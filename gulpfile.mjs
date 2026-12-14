import gulp from "gulp";
import gulpEslintNew from "gulp-eslint-new";
import gulpPlumber from "gulp-plumber";
import gulpPrettier from "gulp-prettier";
import gulpStylelint from "gulp-stylelint-esm";
import fs from "node:fs";
import path from "node:path";
import { compilePack, extractPack } from "@foundryvtt/foundryvtt-cli";

const PACKS = [
  {
    name: "rules",
    packDir: path.resolve("packs/rules"),
    sourceDir: path.resolve("packs/_source/rules")
  }
];

const CSS_FILES = ["styles/**/*.css"];
const JS_FILES = ["**/*.js", "**/*.mjs", "!node_modules/**"];
const MD_FILES = ["**/*.md", "!node_modules/**"];

function lintJs() {
  return gulp
    .src(JS_FILES)
    .pipe(gulpEslintNew({ overrideConfigFile: "eslint.config.mjs" }))
    .pipe(gulpEslintNew.formatEach("compact", process.stderr))
    .pipe(gulpEslintNew.failAfterError());
}

function lintCss() {
  return gulp.src(CSS_FILES).pipe(
    gulpStylelint({
      failAfterError: true,
      fix: false,
      reporters: [{ formatter: "string", console: true }]
    })
  );
}

const lint = gulp.parallel(lintJs, lintCss);

function fixJs() {
  return gulp
    .src(JS_FILES)
    .pipe(gulpEslintNew({ overrideConfigFile: "eslint.config.mjs", fix: true }))
    .pipe(gulpEslintNew.fix())
    .pipe(gulpEslintNew.formatEach("compact", process.stderr))
    .pipe(gulpEslintNew.failAfterError());
}

function fixCss() {
  return gulp.src(CSS_FILES).pipe(
    gulpStylelint({
      fix: true,
      failAfterError: true,
      reporters: [{ formatter: "string", console: true }]
    })
  );
}

const lintAutoFix = gulp.parallel(fixJs, fixCss);

function checkPrettier() {
  return gulp
    .src([...JS_FILES, ...CSS_FILES, ...MD_FILES])
    .pipe(gulpPlumber())
    .pipe(gulpPrettier.check());
}

const prettier = gulp.series(checkPrettier);

function fixPrettier() {
  return gulp
    .src([...JS_FILES, ...CSS_FILES, ...MD_FILES])
    .pipe(gulpPrettier())
    .pipe(gulp.dest((file) => file.base));
}

const prettierAutoFix = gulp.series(fixPrettier);

const validate = gulp.parallel(lintJs, lintCss, checkPrettier);
const autoFix = gulp.series(fixJs, fixCss, fixPrettier);

function watchFiles() {
  gulp.watch([...JS_FILES, ...CSS_FILES, ...MD_FILES], validate);
}

export async function unpackPacks() {
  for (const pack of PACKS) {
    if (!fs.existsSync(pack.packDir)) {
      continue;
    }
    fs.mkdirSync(pack.sourceDir, { recursive: true });
    await extractPack(pack.packDir, pack.sourceDir, {
      log: true,
      omitVolatile: true
    });
  }
}

export async function packPacks() {
  for (const pack of PACKS) {
    if (!fs.existsSync(pack.sourceDir)) {
      continue;
    }
    fs.mkdirSync(pack.packDir, { recursive: true });
    await compilePack(pack.sourceDir, pack.packDir, {
      log: true
    });
  }
}

export { watchFiles as default, lint, lintAutoFix, prettier, prettierAutoFix, validate, autoFix };
