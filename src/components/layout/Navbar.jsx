import { useState } from "react";
import { Menu, Monitor, Moon, Sun, X } from "lucide-react";
import {
  MENU_ICON,
  MENU_TOGGLE,
  MOBILE_LINK,
  MOBILE_MENU,
  NAVBAR_BRAND,
  NAVBAR_CONTROLS,
  NAVBAR_HEADER,
  NAVBAR_INNER,
  NAVBAR_LINK,
  NAVBAR_LINKS,
  OWNER_BUTTON,
  THEME_BUTTON_ACTIVE,
  THEME_BUTTON_INACTIVE,
  THEME_GROUP,
  THEME_ICON,
} from "../../styles/NavbarStyles";
import { THEME_LABELS } from "../../utils/labels";
import { THEME_MODES } from "../../utils/useTheme";

const NAVIGATION_ITEMS = [
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#certifications", label: "Certifications" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

const THEME_ICONS = { light: Sun, dark: Moon, system: Monitor };

export const Navbar = ({
  ownerName,
  themeMode,
  onThemeChange,
  isAuthenticated,
  onOpenOwnerArea,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className={NAVBAR_HEADER}>
      <div className={NAVBAR_INNER}>
        <a href="#home" className={NAVBAR_BRAND}>
          {ownerName || "Portfolio"}
        </a>

        <nav className={NAVBAR_LINKS} aria-label="Primary navigation">
          {NAVIGATION_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className={NAVBAR_LINK}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className={NAVBAR_CONTROLS}>
          <div className={THEME_GROUP} role="group" aria-label="Theme">
            {THEME_MODES.map((mode) => {
              const Icon = THEME_ICONS[mode];
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => onThemeChange(mode)}
                  aria-pressed={themeMode === mode}
                  aria-label={THEME_LABELS[mode]}
                  title={THEME_LABELS[mode]}
                  className={
                    themeMode === mode
                      ? THEME_BUTTON_ACTIVE
                      : THEME_BUTTON_INACTIVE
                  }
                >
                  <Icon className={THEME_ICON} />
                </button>
              );
            })}
          </div>

          {onOpenOwnerArea && (
            <button
              type="button"
              onClick={onOpenOwnerArea}
              className={OWNER_BUTTON}
            >
              {isAuthenticated ? "Manage content" : "Owner sign in"}
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={MENU_TOGGLE}
            aria-label="Toggle navigation"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X className={MENU_ICON} />
            ) : (
              <Menu className={MENU_ICON} />
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav className={MOBILE_MENU} aria-label="Mobile navigation">
          {NAVIGATION_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className={MOBILE_LINK}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Navbar;
