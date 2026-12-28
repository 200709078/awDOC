// electron-builder afterPack: Linux paketlerini Debian kurallarına uydurur (lintian, 2026-12-28).
// - Uygulama klasöründe grup ve herkes için yazma izni kalmaz (0777 → 0755, 0666 → 0644): Electron
//   44.10.1'in zip'i dosyaları 0666/0777 dağıtıyordu, awPDF 0.0.12'nin deb'inde /opt/awPDF herkesçe
//   yazılabilirdi; yerel umask 002 de 0664/0775 bırakır.
// - Paylaşılan kitaplıklar çalıştırılabilir olmaz (0644) ve soyulur (Electron'un libvulkan.so.1'i
//   soyulmamış geliyor).
// - deb'e giren telif dosyası (build/linux/copyright) 0644 olur.
// Yalnız Linux'ta çalışır. drAW, drAW2D, drAW3D, awPDF, awDOC ve awCELL'de aynı dosya.
const { readdirSync, chmodSync, lstatSync } = require("node:fs");
const { join } = require("node:path");
const { execFileSync } = require("node:child_process");

function dropGroupOtherWrite(path) {
  const stat = lstatSync(path);
  if (stat.isSymbolicLink()) return;
  const mode = stat.mode & 0o7777;
  if (mode & 0o022) chmodSync(path, mode & ~0o022);
  if (stat.isDirectory()) for (const name of readdirSync(path)) dropGroupOtherWrite(join(path, name));
}

exports.default = async function afterPack(context) {
  if (context.electronPlatformName !== "linux") return;
  chmodSync(join(context.packager.info.projectDir, "build/linux/copyright"), 0o644);
  const dir = context.appOutDir;
  dropGroupOtherWrite(dir);
  for (const name of readdirSync(dir)) {
    if (!/\.so(\.\d+)*$/.test(name)) continue;
    const file = join(dir, name);
    chmodSync(file, 0o644);
    execFileSync("strip", ["--strip-unneeded", file]);
  }
};
