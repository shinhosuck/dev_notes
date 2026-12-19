from datetime import datetime

dt = datetime.now()
dt_str = dt.strftime("%Y-%m-%d %H:%M:%S")

"""
| Code | Meaning               |
| ---- | --------------------- |
| `%H` | Hour (24-hour, 00–23) |
| `%I` | Hour (12-hour, 01–12) |
| `%p` | AM or PM              |
| `%M` | Minute                |
| `%S` | Second                |
| `%Y` | Year                  |
| `%m` | Month                 |
| `%d` | Day                   |

dt.strftime('%Y-%m-%d %-I:%M %p')
"2026-04-05 6:54 PM"
"""
