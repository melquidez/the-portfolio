import { project } from "./project";
import { service } from "./service";
import { post } from "./post";
import { siteSettings } from "./siteSettings";
import { pageMetadata } from "./pageMetadata";
import { aboutPage } from "./aboutPage";
import { homePage } from "./homePage";
import { howWeWork } from "./howWeWork";
import { servicesPage } from "./servicesPage";

/** All document/object types the Studio can create. */
export const schemaTypes = [
  project,
  service,
  post,
  siteSettings,
  pageMetadata,
  aboutPage,
  homePage,
  howWeWork,
  servicesPage,
];
