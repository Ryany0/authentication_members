const membershipRouter = require("express").Router();
const membershipController = require("../controller/membership-controller");

membershipRouter.get("/", membershipController.getMembershipPage);
membershipRouter.post("/", membershipController.joinPremiumMembership);
membershipRouter.get("/secret-admin-page", membershipController.getAdminPage);
membershipRouter.post("/secret-admin-page", membershipController.joinAdmin);

module.exports = membershipRouter;