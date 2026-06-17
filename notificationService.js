import notificationApi from "../api/notificationApi";
import logger from "../middleware/logger";
export const getNotifications = async (
    page,
    limit,
    type
) => {
    try {
        logger("Fetching notifications", {
            page,
            limit,
            type,
        });
        const response = await notificationApi.get("/notifications",
            {
                params: {
                    page,
                    limit,
                    notification_type: type,
                },
            }
        );
        return response.data;
    } catch(error) {
        logger("Error", error);

        throw error;
    }
};