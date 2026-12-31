"use strict";
var userRoles;
(function (userRoles) {
    userRoles[userRoles["ADMIN"] = 0] = "ADMIN";
    userRoles[userRoles["MODERATOR"] = 1] = "MODERATOR";
    userRoles[userRoles["REGULATOR"] = 2] = "REGULATOR";
    userRoles[userRoles["GUEST"] = 3] = "GUEST";
})(userRoles || (userRoles = {}));
function getPermission(role) {
    if (role == userRoles.ADMIN) {
        return "FULL ACCESS: Can manage users, settings, and content.";
    }
    else if (role == userRoles.MODERATOR) {
        return "Can manage content and moderate comments.";
    }
    else if (role == userRoles.REGULATOR) {
        return "Can have access to publishing and commenting.";
    }
    else if (role == userRoles.GUEST) {
        return "Guest user with read-only access.";
    }
    else {
        return "Does not match the correct users.";
    }
}
const users = [
    { name: "Yahya Samba", roles: userRoles.ADMIN },
    { name: "Xarun Soumare", roles: userRoles.REGULATOR },
    { name: "Moussa ", roles: userRoles.MODERATOR },
    { name: "Fatima ", roles: userRoles.GUEST }
];
const testerAd = getPermission(userRoles.ADMIN);
const testerMod = getPermission(userRoles.MODERATOR);
const testerReg = getPermission(userRoles.REGULATOR);
const testerGue = getPermission(userRoles.GUEST);
console.log(testerAd);
console.log(testerMod);
console.log(testerReg);
console.log(testerGue);
console.log("      ");
for (const user of users) {
    const list = getPermission(user.roles);
    console.log(`${user.name} (${user.roles}: ${list} )`);
}
