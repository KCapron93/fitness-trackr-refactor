import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getActivity } from "../api/activities";

/** Shows the name, description, and creator of a single activity. */
export default function ActivityDetails() {
  const { id } = useParams();

  const [activity, setActivity] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const syncActivity = async () => {
      setError(null);
      try {
        setActivity(await getActivity(id));
      } catch (e) {
        setError(e.message);
      }
    };
    syncActivity();
  }, [id]);

  if (error) return <p role="alert">{error}</p>;
  if (!activity) return <p>Loading...</p>;

  return (
    <article>
      <h1>{activity.name}</h1>
      <p>{activity.description}</p>
      <p>Created by {activity.creatorName}</p>
    </article>
  );
}
