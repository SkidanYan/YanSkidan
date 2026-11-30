const gulp = require('gulp');
const fileInclude = require('gulp-file-include');
const sass = require('gulp-sass')(require('sass'));
const browserSync = require('browser-sync').create();
const { deleteAsync } = require('del');
const esbuild = require('esbuild');
const fs = require('node:fs');
const path = require('node:path');

const outputDirectory = path.resolve(
  process.env.BUILD_OUTPUT_DIRECTORY || 'dist'
);

const paths = {
  htmlEntry: 'src/*.html',
  htmlWatch: 'src/**/*.html',
  stylesEntry: fs.existsSync('src/main/main.scss')
    ? 'src/main/main.scss'
    : 'src/scss/main.scss',
  stylesWatch: 'src/**/*.scss',
  scriptsEntry: fs.existsSync('src/main/main.ts')
    ? 'src/main/main.ts'
    : 'src/ts/main.ts',
  scriptsWatch: 'src/**/*.ts',
  imagesSrc: 'src/images/**/*',
  imagesDir: 'src/images',
  fontsSrc: 'src/fonts/**/*',
  fontsDir: 'src/fonts',
  faviconSrc: 'src/images/favicons/favicon.ico'
};

function clean() {
  return deleteAsync([outputDirectory], { force: true });
}

function html() {
  return gulp
    .src(paths.htmlEntry)
    .pipe(
      fileInclude({
        prefix: '@@',
        basepath: '@file'
      })
    )
    .pipe(gulp.dest(outputDirectory));
}

function styles() {
  return gulp
    .src(paths.stylesEntry)
    .pipe(
      sass({
        includePaths: ['src', 'src/main', 'src/scss']
      }).on('error', sass.logError)
    )
    .pipe(gulp.dest(path.join(outputDirectory, 'css')))
    .pipe(browserSync.stream());
}

function scripts() {
  return esbuild.build({
    entryPoints: [paths.scriptsEntry],
    bundle: true,
    outfile: path.join(outputDirectory, 'js', 'main.js'),
    format: 'esm',
    target: 'es2020',
    sourcemap: true
  });
}

function images() {
  if (!fs.existsSync(paths.imagesDir)) {
    return Promise.resolve();
  }

  return gulp
    .src(paths.imagesSrc, { encoding: false })
    .pipe(gulp.dest(path.join(outputDirectory, 'images')))
    .pipe(browserSync.stream());
}

function fonts() {
  if (!fs.existsSync(paths.fontsDir)) {
    return Promise.resolve();
  }

  return gulp
    .src(paths.fontsSrc, { encoding: false })
    .pipe(gulp.dest(path.join(outputDirectory, 'fonts')))
    .pipe(browserSync.stream());
}

function favicon() {
  if (!fs.existsSync(paths.faviconSrc)) {
    return Promise.resolve();
  }

  return gulp
    .src(paths.faviconSrc, {
      encoding: false,
      allowEmpty: true
    })
    .pipe(gulp.dest(outputDirectory));
}

function serve(done) {
  browserSync.init({
    server: outputDirectory,
    port: 3000,
    open: false
  });
  done();
}

function reload(done) {
  browserSync.reload();
  done();
}

function watchFiles() {
  gulp.watch(paths.htmlWatch, gulp.series(html, reload));
  gulp.watch(paths.stylesWatch, styles);
  gulp.watch(paths.scriptsWatch, gulp.series(scripts, reload));
  gulp.watch(paths.imagesSrc, gulp.series(images, favicon, reload));
  gulp.watch(paths.fontsSrc, gulp.series(fonts, reload));
}

const build = gulp.series(
  clean,
  gulp.parallel(html, styles, scripts, images, fonts, favicon)
);

const dev = gulp.series(build, serve, watchFiles);

exports.clean = clean;
exports.html = html;
exports.styles = styles;
exports.scripts = scripts;
exports.images = images;
exports.fonts = fonts;
exports.favicon = favicon;
exports.build = build;
exports.dev = dev;
exports.default = dev;
