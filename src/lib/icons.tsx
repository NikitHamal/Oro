import add from "../assets/icons/add.svg?raw";
import search from "../assets/icons/search.svg?raw";
import settings from "../assets/icons/settings.svg?raw";
import arrow_back from "../assets/icons/arrow_back.svg?raw";
import visibility from "../assets/icons/visibility.svg?raw";
import more_vert from "../assets/icons/more_vert.svg?raw";
import check_circle from "../assets/icons/check_circle-fill.svg?raw";
import close from "../assets/icons/close.svg?raw";
import content_copy from "../assets/icons/content_copy.svg?raw";
import share from "../assets/icons/share.svg?raw";
import link from "../assets/icons/link.svg?raw";
import mic from "../assets/icons/mic.svg?raw";
import phone from "../assets/icons/phone_android.svg?raw";
import tablet from "../assets/icons/tablet.svg?raw";
import desktop from "../assets/icons/desktop_windows.svg?raw";
import history from "../assets/icons/history.svg?raw";
import lock from "../assets/icons/lock.svg?raw";
import branch from "../assets/icons/fork_right.svg?raw";
import merge from "../assets/icons/merge.svg?raw";
import checklist from "../assets/icons/checklist.svg?raw";
import down from "../assets/icons/keyboard_arrow_down.svg?raw";
import radio_off from "../assets/icons/radio_button_unchecked.svg?raw";
import radio_on from "../assets/icons/radio_button_checked.svg?raw";
import edit from "../assets/icons/edit.svg?raw";
import pin from "../assets/icons/push_pin.svg?raw";
import arrow_forward from "../assets/icons/arrow_forward.svg?raw";
import ads_click from "../assets/icons/ads_click.svg?raw";
import refresh from "../assets/icons/refresh.svg?raw";
import light_mode from "../assets/icons/light_mode.svg?raw";
import dark_mode from "../assets/icons/dark_mode.svg?raw";
import folder from "../assets/icons/folder.svg?raw";
import description from "../assets/icons/description.svg?raw";
import play_arrow from "../assets/icons/play_arrow.svg?raw";
import check from "../assets/icons/check.svg?raw";
import public_ from "../assets/icons/public.svg?raw";
import chevron_right from "../assets/icons/chevron_right.svg?raw";
import arrow_upward from "../assets/icons/arrow_upward.svg?raw";
import palette from "../assets/icons/palette.svg?raw";
import slideshow from "../assets/icons/slideshow.svg?raw";
import movie from "../assets/icons/movie.svg?raw";
import web from "../assets/icons/web.svg?raw";
import layers from "../assets/icons/layers.svg?raw";
import comment from "../assets/icons/comment.svg?raw";
import code from "../assets/icons/code.svg?raw";
import dashboard from "../assets/icons/dashboard_customize.svg?raw";
import notifications from "../assets/icons/notifications.svg?raw";

const ICONS = {
  add, search, settings, arrow_back, visibility, more_vert, check_circle, close, content_copy, share, link, mic,
  phone, tablet, desktop, history, lock, branch, merge, checklist, down, radio_off, radio_on, edit, pin,
  arrow_forward, ads_click, refresh, light_mode, dark_mode, folder, description, play_arrow, check, public: public_,
  chevron_right, arrow_upward, palette, slideshow, movie, web, layers, comment, code, dashboard, notifications,
} as const;

export type IconName = keyof typeof ICONS;

export function Icon({ name, size, className = "" }: { name: IconName; size?: "s" | "l"; className?: string }) {
  return <span className={`ic ${size ?? ""} ${className}`} aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS[name] }} />;
}
