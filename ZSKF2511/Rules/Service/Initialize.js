export default function Initialize(context) {

    // Perform pre data initialization task

    // Initialize all your Data sources
    let _DEST_SAM2511_PPROP = context.executeAction('/ZSKF2511/Actions/DEST_SAM2511_PPROP/Service/InitializeOffline.action');
    let _DEST_SAM2511_ONLINE_PPROP = context.executeAction('/ZSKF2511/Actions/DEST_SAM2511_ONLINE_PPROP/Service/InitializeOffline.action');

    //You can add more service initialize actions here

    return Promise.all([_DEST_SAM2511_PPROP, _DEST_SAM2511_ONLINE_PPROP]).then(() => {
        // After Initializing the DB connections

        // Display successful initialization  message to the user
        return context.executeAction({

            "Name": "/ZSKF2511/Actions/GenericToastMessage.action",
            "Properties": {
                "Message": "Application Services Initialized",
                "Animated": true,
                "Duration": 1,
                "IsIconHidden": true,
                "NumberOfLines": 1
            }
        });
    }).catch(() => {
        return false;
    });
}