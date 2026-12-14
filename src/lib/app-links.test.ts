import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const APP_PACKAGE = "com.soupytag.app";
const APP_SIGNING_SHA256 =
  "7E:A9:33:6D:1A:A5:09:9B:3B:27:ED:C4:A5:81:E2:1E:FD:FE:82:89:4C:66:2B:E2:E8:83:38:B1:DE:60:CE:73";

test("Digital Asset Links associates soupytag.company with the Play-signed app", () => {
  const statements = JSON.parse(
    readFileSync(new URL("../../public/.well-known/assetlinks.json", import.meta.url), "utf8"),
  );

  assert.deepEqual(statements, [
    {
      relation: ["delegate_permission/common.handle_all_urls"],
      target: {
        namespace: "android_app",
        package_name: APP_PACKAGE,
        sha256_cert_fingerprints: [APP_SIGNING_SHA256],
      },
    },
  ]);
});

test("Android manifest requests verified HTTPS links for soupytag.company", () => {
  const manifest = readFileSync(
    new URL("../../android/app/src/main/AndroidManifest.xml", import.meta.url),
    "utf8",
  );

  assert.match(manifest, /<intent-filter android:autoVerify="true">/);
  assert.match(manifest, /<data android:scheme="https" android:host="soupytag\.company" \/>/);
});
