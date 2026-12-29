import { FETCH_JOBS, LIKE_JOB, CLEAR_LIKED_JOBS } from "./types";

// The lesson uses a local job response so it can be run offline.
export const fetchJobs = (_region, callback) => async dispatch => {
  try {
    const data = {
      results: [
        {
          company: "Apple",
          jobtitle: "Amazing job",
          formattedRelativeTime: "YOOO",
          snippet: "Amazing snippet",
          longitude: -122,
          latitude: 37,
          jobId: "1212",
          url: "https://google.com"
        }
      ]
    };
    dispatch({ type: FETCH_JOBS, payload: data });
    callback();
  } catch (e) {
    console.log(e);
  }
};

export const likeJob = job => {
  return { payload: job, type: LIKE_JOB };
};

export const clearLikedJobs = () => {
  return { type: CLEAR_LIKED_JOBS };
};
