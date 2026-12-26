$port = if ($args.Count -gt 0) { $args[0] } else { "8000" }
python -m http.server $port
