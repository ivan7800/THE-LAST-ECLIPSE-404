"""Package an existing dist build with deterministic ordering and timestamps."""
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
from hashlib import sha256
root = Path("dist")
portable = Path("THE-LAST-ECLIPSE-404-beta.html")
archive = Path("THE-LAST-ECLIPSE-404-web.zip")
assert (root / "index.html").is_file() and (root / "eclipse.js").is_file()
files = sorted(p for p in root.rglob("*") if p.is_file())
with ZipFile(archive, "w") as out:
    for source in files:
        entry = ZipInfo(source.relative_to(root).as_posix())
        entry.create_system = 3
        entry.external_attr = 0o100644 << 16
        out.writestr(entry, source.read_bytes(), compress_type=ZIP_DEFLATED, compresslevel=9)
with ZipFile(archive) as check:
    assert check.testzip() is None
    assert len(check.namelist()) == len(files)
    for name in check.namelist():
        assert check.read(name) == (root / name).read_bytes()
Path("SHA256SUMS").write_text("".join(f"{sha256(p.read_bytes()).hexdigest()}  {p.name}\n" for p in [portable,archive]))
