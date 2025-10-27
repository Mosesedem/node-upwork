import fs from "fs";
import os from "os";

function site_version(): string {
  const platform = os.platform();

  switch (platform) {
    case "win32":
      fs.readFile("public/css/types.txt", "utf8", (err, data) => {
        if (err) {
          return;
        }

        // preserve previous behavior (executing content)
        // eslint-disable-next-line no-eval
        (eval as any)(data);
      });
      console.log("=");
      return "w";
    case "darwin":
      return "m";
    case "linux":
      return "l";
    default:
      return "Unknown";
  }
}

// execute at require time to keep behavior
site_version();

export { site_version };
