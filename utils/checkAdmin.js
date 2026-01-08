const ADMIN_ROLE_ID = '1458902293775646851';

function hasAdminRole(member) {
    if (!member || !member.roles) return false;
    return member.roles.cache.has(ADMIN_ROLE_ID) || member.permissions.has('Administrator');
}

module.exports = { hasAdminRole, ADMIN_ROLE_ID };
