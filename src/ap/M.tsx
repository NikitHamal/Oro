// Exact Material Icons (Outlined / Rounded), the same glyphs the Android app draws.
import o_search from "@material-design-icons/svg/outlined/search.svg?raw";
import o_tune from "@material-design-icons/svg/outlined/tune.svg?raw";
import o_settings from "@material-design-icons/svg/outlined/settings.svg?raw";
import o_push_pin from "@material-design-icons/svg/outlined/push_pin.svg?raw";
import o_today from "@material-design-icons/svg/outlined/today.svg?raw";
import o_date_range from "@material-design-icons/svg/outlined/date_range.svg?raw";
import o_commit from "@material-design-icons/svg/outlined/commit.svg?raw";
import o_check from "@material-design-icons/svg/outlined/check.svg?raw";
import o_add from "@material-design-icons/svg/outlined/add.svg?raw";
import o_more_vert from "@material-design-icons/svg/outlined/more_vert.svg?raw";
import o_arrow_back from "@material-design-icons/svg/outlined/arrow_back.svg?raw";
import o_folder from "@material-design-icons/svg/outlined/folder.svg?raw";
import o_play_arrow from "@material-design-icons/svg/outlined/play_arrow.svg?raw";
import o_code from "@material-design-icons/svg/outlined/code.svg?raw";
import o_expand_more from "@material-design-icons/svg/outlined/expand_more.svg?raw";
import o_expand_less from "@material-design-icons/svg/outlined/expand_less.svg?raw";
import o_edit from "@material-design-icons/svg/outlined/edit.svg?raw";
import o_close from "@material-design-icons/svg/outlined/close.svg?raw";
import o_cloud_upload from "@material-design-icons/svg/outlined/cloud_upload.svg?raw";
import o_key from "@material-design-icons/svg/outlined/key.svg?raw";
import o_link from "@material-design-icons/svg/outlined/link.svg?raw";
import o_layers from "@material-design-icons/svg/outlined/layers.svg?raw";
import o_list_alt from "@material-design-icons/svg/outlined/list_alt.svg?raw";
import o_delete_outline from "@material-design-icons/svg/outlined/delete_outline.svg?raw";
import o_error_outline from "@material-design-icons/svg/outlined/error_outline.svg?raw";
import o_description from "@material-design-icons/svg/outlined/description.svg?raw";
import o_terminal from "@material-design-icons/svg/outlined/terminal.svg?raw";
import o_touch_app from "@material-design-icons/svg/outlined/touch_app.svg?raw";
import o_phone_android from "@material-design-icons/svg/outlined/phone_android.svg?raw";
import o_tablet_android from "@material-design-icons/svg/outlined/tablet_android.svg?raw";
import o_desktop_windows from "@material-design-icons/svg/outlined/desktop_windows.svg?raw";
import o_screen_rotation from "@material-design-icons/svg/outlined/screen_rotation.svg?raw";
import o_dark_mode from "@material-design-icons/svg/outlined/dark_mode.svg?raw";
import o_light_mode from "@material-design-icons/svg/outlined/light_mode.svg?raw";
import o_fit_screen from "@material-design-icons/svg/outlined/fit_screen.svg?raw";
import o_cloud_done from "@material-design-icons/svg/outlined/cloud_done.svg?raw";
import o_content_copy from "@material-design-icons/svg/outlined/content_copy.svg?raw";
import o_open_in_new from "@material-design-icons/svg/outlined/open_in_new.svg?raw";
import o_mic from "@material-design-icons/svg/outlined/mic.svg?raw";
import o_open_in_full from "@material-design-icons/svg/outlined/open_in_full.svg?raw";
import o_chevron_right from "@material-design-icons/svg/outlined/chevron_right.svg?raw";
import o_refresh from "@material-design-icons/svg/outlined/refresh.svg?raw";
import o_arrow_forward from "@material-design-icons/svg/outlined/arrow_forward.svg?raw";
import o_share from "@material-design-icons/svg/outlined/share.svg?raw";
import r_keyboard_arrow_down from "@material-design-icons/svg/round/keyboard_arrow_down.svg?raw";
import r_arrow_upward from "@material-design-icons/svg/round/arrow_upward.svg?raw";
import r_stop from "@material-design-icons/svg/round/stop.svg?raw";

import o_schedule from "@material-design-icons/svg/outlined/schedule.svg?raw";
import o_lock from "@material-design-icons/svg/outlined/lock.svg?raw";
import o_history from "@material-design-icons/svg/outlined/history.svg?raw";
import o_memory from "@material-design-icons/svg/outlined/memory.svg?raw";
import o_account_tree from "@material-design-icons/svg/outlined/account_tree.svg?raw";
import o_arrow_back_ios from "@material-design-icons/svg/outlined/chevron_left.svg?raw";

const MAP = {
  search: o_search,
  tune: o_tune,
  settings: o_settings,
  push_pin: o_push_pin,
  today: o_today,
  date_range: o_date_range,
  commit: o_commit,
  check: o_check,
  add: o_add,
  more_vert: o_more_vert,
  arrow_back: o_arrow_back,
  folder: o_folder,
  play_arrow: o_play_arrow,
  code: o_code,
  expand_more: o_expand_more,
  expand_less: o_expand_less,
  edit: o_edit,
  close: o_close,
  cloud_upload: o_cloud_upload,
  key: o_key,
  link: o_link,
  layers: o_layers,
  list_alt: o_list_alt,
  delete_outline: o_delete_outline,
  error_outline: o_error_outline,
  description: o_description,
  terminal: o_terminal,
  touch_app: o_touch_app,
  phone_android: o_phone_android,
  tablet_android: o_tablet_android,
  desktop_windows: o_desktop_windows,
  screen_rotation: o_screen_rotation,
  dark_mode: o_dark_mode,
  light_mode: o_light_mode,
  fit_screen: o_fit_screen,
  cloud_done: o_cloud_done,
  content_copy: o_content_copy,
  open_in_new: o_open_in_new,
  mic: o_mic,
  open_in_full: o_open_in_full,
  chevron_right: o_chevron_right,
  refresh: o_refresh,
  arrow_forward: o_arrow_forward,
  share: o_share,
  r_keyboard_arrow_down: r_keyboard_arrow_down,
  r_arrow_upward: r_arrow_upward,
  r_stop: r_stop,
  schedule: o_schedule,
  lock: o_lock,
  history: o_history,
  memory: o_memory,
  account_tree: o_account_tree,
  chevron_left: o_arrow_back_ios,
};
export type MName = keyof typeof MAP;

/** Inline Material icon at an exact dp size. */
export function M({ n, s = 24, className = "", style }: { n: MName; s?: number; className?: string; style?: React.CSSProperties }) {
  return <span className={`m ${className}`} style={{ width: s, height: s, ...style }} aria-hidden="true" dangerouslySetInnerHTML={{ __html: MAP[n] }} />;
}
