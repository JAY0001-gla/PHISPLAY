"""Import the exact, locally verified PhisPlay checkpoint."""
from pathlib import Path, PurePosixPath
import hashlib
import shutil
import stat
import tempfile
import zipfile

ROOT = Path(__file__).resolve().parents[2]
ARCHIVE = ROOT / "PhisPlay-Part-29E-Private-CI-Checkpoint.zip"
DEST = ROOT / "feel-the-threat-main"
EXPECTED = "f7b3bc44418a8ab82da3e102c5e5b799b13985cc9a5d3a7c19ce78d0393862d7"
if hashlib.sha256(ARCHIVE.read_bytes()).hexdigest() != EXPECTED:
    raise SystemExit("Archive checksum differs from verified checkpoint.")
with tempfile.TemporaryDirectory(dir=ROOT) as tmp:
    stage = Path(tmp)
    with zipfile.ZipFile(ARCHIVE) as z:
        entries = z.infolist()
        if len(entries) != 254 or sum(i.file_size for i in entries) != 2422302:
            raise SystemExit("Unexpected archive inventory.")
        paths = set()
        for entry in entries:
            name = PurePosixPath(entry.filename)
            mode = stat.S_IFMT(entry.external_attr >> 16)
            if (name.is_absolute() or name.parts[0] != DEST.name
                or len(name.parts) < 2 or ".." in name.parts or ".git" in name.parts
                or "\\" in entry.filename or entry.is_dir()
                or mode not in (0, stat.S_IFREG) or name in paths):
                raise SystemExit(f"Rejected archive entry: {entry.filename}")
            paths.add(name)
            dest = stage.joinpath(*name.parts)
            dest.parent.mkdir(parents=True, exist_ok=True)
            with z.open(entry) as source, dest.open("xb") as target:
                shutil.copyfileobj(source, target)
    candidate = stage / DEST.name
    for required in ("package.json", "package-lock.json", "src/routes/index.tsx", "scripts/ci-verify.sh"):
        if not (candidate / required).is_file():
            raise SystemExit(f"Missing required file: {required}")
    if DEST.exists() or DEST.is_symlink():
        raise SystemExit("Destination already exists; refusing to overwrite.")
    shutil.move(str(candidate), str(DEST))
print("Imported 254 verified source and documentation files.")
