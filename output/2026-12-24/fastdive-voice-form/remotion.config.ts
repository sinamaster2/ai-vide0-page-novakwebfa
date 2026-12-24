import { Config } from "@remotion/cli/config";

// Trial setup only — final MP4 is intentionally not rendered yet (review_required).
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setConcurrency(1);
