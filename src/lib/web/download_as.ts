import { staticUrl } from "#lib/static_url";
import { parse_rk86_binary, file_ext } from "#lib/core/rk86_file_parser.js";
import { emit_rk86_binary, replace_ext } from "#lib/core/rk86_file_emit.js";

// Saves a catalog file (static/files/<name>) in the given tape format. The
// file's own format is downloaded as is; any other is re-encoded from the
// parsed image.
export async function downloadAs(name: string, targetExt: string) {
    const sourceExt = file_ext(name).toLowerCase();
    const outName = replace_ext(name, targetExt);
    if (targetExt === sourceExt) {
        triggerDownload(staticUrl(`files/${name}`), outName);
        return;
    }
    const response = await fetch(staticUrl(`files/${name}`));
    const buf = await response.arrayBuffer();
    const file = parse_rk86_binary(name, Array.from(new Uint8Array(buf)));
    const bytes = emit_rk86_binary(targetExt, file.start, file.end, file.image);
    const url = URL.createObjectURL(new Blob([bytes.buffer as ArrayBuffer], { type: "application/octet-stream" }));
    triggerDownload(url, outName);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function triggerDownload(href: string, name: string) {
    const a = document.createElement("a");
    a.href = href;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
}
