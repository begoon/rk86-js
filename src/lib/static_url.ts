import { asset } from "$app/paths";
import type { AssetPath } from "$app/types";

// URL of a file or directory under static/, prefixed with the base path.
// asset() only accepts known file names, so directory URLs and names built at
// run time (catalog files) go through this helper.
export function staticUrl(path: string): string {
    return asset(path.replace(/^\//, "") as AssetPath);
}
