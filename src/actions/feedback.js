
let feedbackStore = [];

export const submitFeedback = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (!data.name || !data.message || !data.rating) {
        return {
            success: false,
            error: "All fields are required",
        };
    }

    const newFeedback = {
        id: Date.now(),
        name: data.name,
        message: data.message,
        rating: data.rating,
    };

    feedbackStore.push(newFeedback);

    return {
        success: true,
        feedback: newFeedback,
    };
};

export const getFeedbacks = async () => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return feedbackStore;
};