#!/usr/bin/env bash
set -euo pipefail

DOMAIN="${1:-anomaly-rush.com}"
APP_PORT="${APP_PORT:-3000}"
SITE_NAME="${NGINX_SITE_NAME:-web-anomaly-rush}"
PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
NGINX_TEMPLATE="${PROJECT_ROOT}/config/nginx.local.conf"
NGINX_TARGET="/etc/nginx/sites-available/${SITE_NAME}"
NGINX_ENABLED="/etc/nginx/sites-enabled/${SITE_NAME}"
HOSTS_FILE="/etc/hosts"

need_cmd() {
  if ! command -v "$1" >/dev/null 2>&1; then
    echo "Missing required command: $1" >&2
    exit 1
  fi
}

need_cmd awk
need_cmd install
need_cmd mktemp
need_cmd nginx
need_cmd sed
need_cmd systemctl

if [[ ! -f "${NGINX_TEMPLATE}" ]]; then
  echo "Nginx template not found: ${NGINX_TEMPLATE}" >&2
  exit 1
fi

render_nginx_config() {
  sed \
    -e "s/{{SERVER_NAME}}/${DOMAIN}/g" \
    -e "s/{{APP_PORT}}/${APP_PORT}/g" \
    "${NGINX_TEMPLATE}"
}

update_hosts_file() {
  local tmp_file
  tmp_file="$(mktemp)"

  awk -v domain="${DOMAIN}" '
    /^[[:space:]]*#/ || /^[[:space:]]*$/ {
      print
      next
    }
    {
      host_count = 0
      ip = $1

      for (i = 2; i <= NF; i++) {
        if ($i != domain) {
          hosts[++host_count] = $i
        }
      }

      if (host_count > 0) {
        printf "%s", ip
        for (i = 1; i <= host_count; i++) {
          printf " %s", hosts[i]
        }
        printf "\n"
      }

      delete hosts
    }
    END {
      print "127.0.0.1 " domain
    }
  ' "${HOSTS_FILE}" > "${tmp_file}"

  install -m 644 "${tmp_file}" "${HOSTS_FILE}"
  rm -f "${tmp_file}"
}

backup_if_exists() {
  local path="$1"

  if [[ -f "${path}" ]]; then
    cp "${path}" "${path}.bak.$(date +%Y%m%d%H%M%S)"
  fi
}

if [[ "${EUID}" -ne 0 ]]; then
  echo "Please run this script with sudo:" >&2
  echo "  sudo $0 ${DOMAIN}" >&2
  exit 1
fi

backup_if_exists "${NGINX_TARGET}"
backup_if_exists "${HOSTS_FILE}"

render_nginx_config > "${NGINX_TARGET}"
ln -sfn "${NGINX_TARGET}" "${NGINX_ENABLED}"
update_hosts_file

nginx -t
systemctl restart nginx

cat <<EOF
Local domain is ready.
- Domain: http://${DOMAIN}
- Upstream app: http://127.0.0.1:${APP_PORT}

Make sure the Node app is running:
  npm run dev
EOF
