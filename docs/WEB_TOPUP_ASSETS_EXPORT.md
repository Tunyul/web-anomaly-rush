# Web Top-up Assets Export

Dokumen ini merangkum aset visual dari game Anomaly Rush yang digunakan di Web Portal untuk menjaga konsistensi identitas "Brainrot/Arcade".

## 1. Character & Animation Assets

| Asset Name          | Godot Path                                            | Web Usage                      | Export Note                                |
| :------------------ | :---------------------------------------------------- | :----------------------------- | :----------------------------------------- |
| **Izan Run Sprite** | `res://assets/characters/run/izan_run0005.png`        | Landing Page "Game World" Lane | Use as static icon or simple CSS animation |
| **Idle Run**        | `res://assets/characters/run/idle_run.png`            | Hero Section Character         | High-res PNG with transparency             |
| **Jump Sprite**     | `res://assets/characters/sprite-jump-256px-16-v2.png` | Loading State / Achievement    | Optional for dynamic UI feedback           |

## 2. Product & Economy Icons

| Asset Name          | Godot Path                                    | Web Usage                     | Export Note                     |
| :------------------ | :-------------------------------------------- | :---------------------------- | :------------------------------ |
| **Diamond/Gem**     | `res://assets/products/diamond-1024x1024.png` | Main Product Icon (All Packs) | Primary asset for Store section |
| **Coin Multiplier** | `res://assets/icons/icon_coin2x_96x96.png`    | Bundle Details / Power-ups    | 96x96px, transparent background |
| **Magnet**          | `res://assets/icons/icon_magnet_v1_96x96.png` | Bundle Details / Power-ups    | Represents utility items        |
| **Shield**          | `res://assets/icons/icon_shield.png`          | Trust Badges / Bundles        | Symbolizes protection/security  |
| **Boost**           | `res://assets/icons/icon_boost_96x96.png`     | Trust Badges / Instant Grant  | Visual cue for speed/efficiency |
| **Trophy**          | `res://assets/icons/icon_trophy_128x128.png`  | Leaderboard / Rank Lane       | 128x128px for high visibility   |

## 3. Environment & Backgrounds (Parallax)

| Asset Name          | Godot Path                                    | Web Usage                    | Export Note                            |
| :------------------ | :-------------------------------------------- | :--------------------------- | :------------------------------------- |
| **Sky Layer**       | `res://assets/hero/background/Sky.png`        | Hero Background (Layer 1)    | Wide aspect ratio, seamless horizontal |
| **Mountain Layers** | `res://assets/hero/background/Mountain_*.png` | Hero Background (Layer 2-5)  | Multiple depths for parallax effect    |
| **Hills Layers**    | `res://assets/hero/background/Hills_*.png`    | Hero Background (Foreground) | Closest layer to the "camera"          |
| **Grass Tile**      | `res://assets/tiles/GrassMid.png`             | Scrolling Ground Effect      | Used in CSS `repeat-x` animation       |

## 4. UI Elements (Arcade Style)

| Asset Name        | Godot Path                                                  | Web Usage                 | Export Note                         |
| :---------------- | :---------------------------------------------------------- | :------------------------ | :---------------------------------- |
| **Panel Setting** | `res://assets/ui-reference/panel/panel_setting_685x356.png` | Modal Backgrounds / Cards | Frame for content sections          |
| **Shop Button**   | `res://assets/ui-reference/tombol/tombol_shop_256x128.png`  | CTA Buttons               | Reference for "Chunky" button style |
| **Start Button**  | `res://assets/ui-reference/tombol/tombol_mulai_256x128.png` | Primary Actions           | High-contrast arcade button         |

## 5. Typography

- **Headings**: Fredoka (Variable Weight 300-700) - _Playful and rounded._
- **Body Text**: Nunito (Variable Weight 200-1000) - _Clean and highly readable._

---

_Note: All assets are located in `public/assets/` within the web repository, synced from the Godot project structure._
