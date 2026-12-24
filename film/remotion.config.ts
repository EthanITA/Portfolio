import { Config } from "@remotion/cli/config";

Config.setPublicDir("../public");
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(95);
Config.setCrf(17);
Config.setPixelFormat("yuv420p");
Config.setColorSpace("bt709");
Config.setOverwriteOutput(true);
