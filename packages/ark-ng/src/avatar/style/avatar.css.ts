export const style = /*css*/ `
    .ark-avatar {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: dt('avatar.width');
        height: dt('avatar.height');
        font-size: dt('avatar.font.size');
        background: dt('avatar.background');
        color: dt('avatar.color');
        border-radius: dt('avatar.border.radius');
    }

    .ark-avatar-image {
        background: transparent;
    }

    .ark-avatar-circle {
        border-radius: 50%;
    }

    .ark-avatar-circle img {
        border-radius: 50%;
    }

    .ark-avatar-icon {
        font-size: dt('avatar.icon.size');
        width: dt('avatar.icon.size');
        height: dt('avatar.icon.size');
    }

    .ark-avatar img {
        width: 100%;
        height: 100%;
    }

    .ark-avatar-lg {
        width: dt('avatar.lg.width');
        height: dt('avatar.lg.width');
        font-size: dt('avatar.lg.font.size');
    }

    .ark-avatar-lg .ark-avatar-icon {
        font-size: dt('avatar.lg.icon.size');
        width: dt('avatar.lg.icon.size');
        height: dt('avatar.lg.icon.size');
    }

    .ark-avatar-xl {
        width: dt('avatar.xl.width');
        height: dt('avatar.xl.width');
        font-size: dt('avatar.xl.font.size');
    }

    .ark-avatar-xl .ark-avatar-icon {
        font-size: dt('avatar.xl.icon.size');
        width: dt('avatar.xl.icon.size');
        height: dt('avatar.xl.icon.size');
    }

    .ark-avatar-group {
        display: flex;
        align-items: center;
    }

    .ark-avatar-group .ark-avatar + .ark-avatar {
        margin-inline-start: dt('avatar.group.offset');
    }

    .ark-avatar-group .ark-avatar {
        border: 2px solid dt('avatar.group.border.color');
    }

    .ark-avatar-group .ark-avatar-lg + .ark-avatar-lg {
        margin-inline-start: dt('avatar.lg.group.offset');
    }

    .ark-avatar-group .ark-avatar-xl + .ark-avatar-xl {
        margin-inline-start: dt('avatar.xl.group.offset');
    }
`;
