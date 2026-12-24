"""Use Hugo's public origin for offline exports and URL checks as well."""
import re
from pathlib import Path
from urllib.parse import urlsplit


def public_base():
    # The workflow runs with the Python standard library only. The two URL
    # settings in hugo.yaml are plain HTTPS scalars, one per line.
    config = (Path(__file__).resolve().parents[1] / "hugo.yaml").read_text(encoding="utf-8")
    urls = re.findall(r"^(?:baseURL|[ ]+publicBaseURL):[ ]+(https://[^/\s]+/)[ ]*$", config, re.M)
    if len(urls) != 2 or urls[0] != urls[1]:
        raise ValueError("Set baseURL and discussions.publicBaseURL to the same HTTPS origin in hugo.yaml")
    return urls[0]


BASE_URL = public_base()
ORIGIN = BASE_URL.rstrip("/")
HOST = urlsplit(BASE_URL).netloc
