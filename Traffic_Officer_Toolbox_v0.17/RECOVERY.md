# Administrator recovery • v0.15.1

## Set up once

1. Back up the previous version. Deploy only the officer app. Keep the separate Toolbox_Recovery_Admin.html on trusted computers. Open it locally in a current desktop browser. No account, subscription or server is required.
2. On your own computer select **Create credentials → Owner**. Use a unique passphrase of at least 14 characters. Keep the downloaded PRIVATE file in approved secure storage with a protected backup. Keep the passphrase separately. Open the private file again to confirm you can unlock it. Never share a private file, publish it, or put it in the app folder.
3. Give each trusted additional admin a clean copy of the same HTML. They choose **Create credentials → Additional administrator** and keep their own PRIVATE file. They send you only the PUBLIC file.
4. In your owner session, select that PUBLIC file, choose **Review & authorize**, then verify the key ID directly with that person over a trusted channel. A new PRIVATE owner file downloads after each change. Use the latest one from now on. Older files still contain signing authority and may contain stale lists. Secure them accordingly.
5. Choose **Download signed admin list**. Distribute the current ADMIN-LIST file privately to officers. Give them the owner fingerprint separately so they can verify it. An owner created by someone else cannot update devices already enrolled with your key.

## Enroll each officer before a forgotten PIN

In the officer app, open **Settings → Set up recovery**. Choose the signed list, enter the current PIN, and confirm the owner fingerprint and names. Register the displayed device ID against the officer’s verified identity in a separate protected log. Repeat on each installation. The app has no central directory. Anyone with an authorized private key and its passphrase plus the corresponding encrypted device data could access the records. Limit the list to trusted custodians.

## Reset a PIN

1. On the locked device tap **Forgot PIN?** Choose an admin, create a request and download the REQUEST file. Keep the page open. Give the file to that admin through an approved channel.
2. The admin opens their PRIVATE file in the admin tool, selects the request and chooses **Review request**. In person, check the officer’s identity, match the device ID to the enrollment log and compare the full request code to the officer’s live screen. Do not approve based on a file, message or screenshot alone.
3. Choose **Verified • issue approval**. Return the APPROVAL file only to that officer. Record the request code, device ID, time and approver in the protected log.
4. The officer selects the approval on the same open screen, enters a new PIN twice and chooses **Reset & unlock**. Create a fresh encrypted backup. Requests expire after 15 minutes by device clock. Restart if the page closes or either device clock is wrong. No officer PIN or records need to be shared.

## Remove an administrator

Open your latest PRIVATE owner file. Choose **Remove**, keep the updated private file and download a fresh signed list. Every officer must import it through **Settings → Update admin list** using their current PIN. Verify completion for each enrolled device. Until then the old admin can still recover those devices. Updates rotate the local key but cannot revoke access to copies made earlier. Promptly handle lost admin keys or suspected exposure through your agency’s security process.

## Limits

This offline prototype uses file exchange and local clocks. It cannot remotely revoke access, enforce a central audit trail, or recover deleted browser data. Admin recovery only works on pre-enrolled devices. Backups remain independent and require their original PIN. Restoring to a new device requires enrollment there. Losing the owner key or passphrase can prevent future list changes. Keep a tested backup. Have the implementation reviewed before any sensitive use.
