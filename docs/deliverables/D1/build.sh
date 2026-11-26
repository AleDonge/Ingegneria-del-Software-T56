#!/bin/sh
set -eu

if [ "$#" -gt 1 ]; then
    echo "Uso: sh path/to/build.sh [output.pdf]" >&2
    exit 2
fi

output=${1:-}
case "$output" in
    '') output=D1-requirements-analysis.pdf ;;
    /*) ;;
    *) output="$PWD/$output" ;;
esac

cd "$(dirname "$0")"
export LC_COLLATE=C

exec pandoc --from=markdown-implicit_figures-smart --pdf-engine=typst \
    --standalone --toc --toc-depth=1 --fail-if-warnings \
    --resource-path=.:use-cases:user-flows \
    --output="$output" \
    front-matter.md project.md \
    requirements/functional/README.md requirements/functional/RF-[0-9][0-9].md \
    requirements/non-functional/README.md requirements/non-functional/RNF-[0-9][0-9].md \
    use-cases/README.md use-cases/UC-[0-9][0-9].md \
    user-stories/README.md user-stories/US-[0-9][0-9].md \
    front-end.md user-flows/README.md user-flows/UF-[0-9][0-9].md \
    traceability.md decisions.md references.md
