#!/bin/sh
set -eu
cd "$(dirname "$0")"
export GH_HOST=github.com
repo=edheltzel/empryo-pstack
version=v1.0.0
if [ "$(gh api user -q .login)" != edheltzel ]; then
    echo 'Sign in as edheltzel before publishing.' >&2
    exit 1
fi
commit=$(git rev-parse --verify HEAD)
changes=$(git status --porcelain)
if [ -n "$changes" ]; then
    echo 'Commit your changes before publishing.' >&2
    exit 1
fi
git var GIT_COMMITTER_IDENT >/dev/null
if git show-ref --verify --quiet "refs/tags/$version"; then
    if [ "$(git rev-parse "refs/tags/$version^{commit}")" != "$commit" ]; then
        echo "$version does not match HEAD." >&2
        exit 1
    fi
else
    git tag -a "$version" "$commit" -m "$version"
fi
url="https://github.com/$repo.git"
case "$*" in
    '') gh repo create "$repo" --public --description 'PStack morph for Empryo' ;;
    --resume)
        [ "$(gh api "repos/$repo" -q '.full_name + ":" + .visibility')" = "$repo:public" ] || exit 1
        refs=$(git ls-remote --refs "$url")
        if [ -n "$refs" ]; then
            expected=$(printf '%s\trefs/heads/master\n%s\trefs/tags/%s' "$commit" "$(git rev-parse "refs/tags/$version")" "$version")
            [ "$refs" = "$expected" ] || { echo 'Unexpected remote refs.' >&2; exit 1; }
        fi ;;
    *) echo 'Usage: publish.sh [--resume]' >&2; exit 1 ;;
esac
git -c push.followTags=false push --atomic "$url" "$commit:refs/heads/master" "refs/tags/$version"
gh repo edit "$repo" --default-branch master
echo "Install line: $repo/pstack.json"
