import pdfTools from './pdf-tools';
import pdfSplit from './pdf-split';
import nav from './nav';
import editor from './editor';
import beautifier from './beautifier';
import rounded from './rounded';
import remover from './remover';
import blurBackground from './blurBackground';
import compressor from './compressor';
import longImage from './longImage';
import screenshot from './screenshot';
import videoConvert from './videoConvert';
import convert from './convert';
import viewer from './viewer';

export default {
    title: '在线图片编辑器｜免费截图、图片压缩与格式转换工具 - KixTools Photo',
    description:
        'KixTools Photo 免费在线图片工具箱：截图、截图美化、修图、图片压缩、去除背景、JPG/PNG/WebP 格式转换、PDF 与长图合成。文件在浏览器本地处理，无需上传，免注册即可使用。',
    keywords:
        '在线图片编辑,免费截图工具,图片压缩,图片格式转换,去背景,长图合成,在线修图,截图美化,jpg转webp,png转jpg,KixTools Photo',
    privacy: '隐私',
    terms: '条款',
    blog: '博客',
    nav,
    pdfTools,
    pdfSplit,
    editor,
    beautifier,
    rounded,
    remover,
    blurBackground,
    compressor,
    longImage,
    screenshot,
    videoConvert,
    convert,
    viewer
};
