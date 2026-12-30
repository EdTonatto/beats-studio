#!/usr/bin/env python3
"""Download the audio of a YouTube video as an MP3.

Usage:
    python download_mp3.py "https://www.youtube.com/watch?v=VIDEO_ID"
    python download_mp3.py "URL" -o music
"""

import argparse
import shutil
import sys
from pathlib import Path

try:
    from yt_dlp import YoutubeDL
    from yt_dlp.utils import DownloadError
except ImportError:
    sys.exit('yt-dlp is not installed. Run: pip install -U "yt-dlp[default]"')


def download_mp3(url: str, folder: str = ".") -> Path:
    """Download one video's audio and return the path of the MP3."""
    out_dir = Path(folder)
    out_dir.mkdir(parents=True, exist_ok=True)

    options = {
        "format": "bestaudio/best",
        "outtmpl": str(out_dir / "%(title)s.%(ext)s"),
        "noplaylist": True,  # only this video, even if the link has a playlist
        "windowsfilenames": True,  # avoid characters that break filenames
        "postprocessors": [
            {
                "key": "FFmpegExtractAudio",
                "preferredcodec": "mp3",
                "preferredquality": "192",
            }
        ],
    }

    with YoutubeDL(options) as ydl:
        info = ydl.extract_info(url, download=True)
        return Path(ydl.prepare_filename(info)).with_suffix(".mp3")


def main() -> None:
    parser = argparse.ArgumentParser(description="YouTube link to MP3")
    parser.add_argument("url", help="YouTube video link (keep it in quotes)")
    parser.add_argument("-o", "--output", default=".", help="destination folder")
    args = parser.parse_args()

    if not shutil.which("ffmpeg"):
        sys.exit("FFmpeg was not found. Install it and add it to your PATH.")

    try:
        path = download_mp3(args.url, args.output)
    except DownloadError as error:
        sys.exit(f"Download failed: {error}")

    print(f"Saved: {path.resolve()}")


if __name__ == "__main__":
    main()
