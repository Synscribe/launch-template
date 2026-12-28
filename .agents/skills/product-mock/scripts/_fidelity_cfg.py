#!/usr/bin/env python3
"""Write the config for each phase of check-clone-fidelity.sh.

Its own file rather than an inline heredoc: nesting a python heredoc inside a
bash heredoc inside a shell call is how the first version of this driver died.

  _fidelity_cfg.py shoot <cfg> <url> <slug> <port> <threshold>
  _fidelity_cfg.py diff  <cfg> <url> <slug> <port> <threshold> <phase1-output>
"""
import json
import sys


def main():
    phase, cfg_path, url, slug, port, th = sys.argv[1:7]
    cfg = {"url": url, "slug": slug, "port": int(port),
           "threshold": float(th), "phase": phase}
    if phase == "diff":
        lines = open(sys.argv[7]).read().split("\n")
        try:
            i = lines.index("SHOTS_JSON_START")
            j = lines.index("SHOTS_JSON_END")
        except ValueError:
            print("  FAIL  phase 1 printed no shot metadata")
            print("VERDICT: FAIL")
            return 1
        cfg["shots"] = json.loads("\n".join(lines[i + 1:j]))
        if not cfg["shots"]:
            print("  FAIL  phase 1 captured no screenshots")
            print("VERDICT: FAIL")
            return 1
    with open(cfg_path, "w") as fh:
        json.dump(cfg, fh)
    return 0


if __name__ == "__main__":
    sys.exit(main())
