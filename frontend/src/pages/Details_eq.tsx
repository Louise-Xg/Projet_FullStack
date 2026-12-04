import { useParams } from "react-router";
import { useState, useEffect } from "react";
import type { Earthquake } from "../types/Earthquake";
import { Link } from "react-router";
import styles from "../styles/Details_eq.module.css";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";
import Formular from "./Formular";
import InteractiveMap from "../components/InteractiveMap";

function Details_eq() {
  // 1. Get id from the url of the backend/blablabla/id, here the id is a string
  const { id } = useParams();
  const navigate = useNavigate();

  const [target_earthquake, setTarget_Earthquake] = useState<Earthquake | null>(
    null,
  );

  useEffect(() => {
    async function fetchData() {
      const rawData = await fetch(`http://localhost:30000/eq_catalog/${id}`);
      const cleanData = (await rawData.json()) as Earthquake;
      setTarget_Earthquake(cleanData);
    }
    fetchData();
  }, []);

  const hDeleteEq = async () => {
    if (confirm("Are you sure you want to delete this earthquake?")) {
      if (
        confirm(
          "How dare you?! \n Do you REALLY want to delete this earthquake?! \n YOU EVIL PERSON!",
        )
      ) {
        await fetch(`http://localhost:30000/eq_catalog/${id}`, {
          method: "DELETE",
        });
        navigate("/full_eq_catalog");
        toast("You... did it !");
      }
    }
  };

  // 2. Handle missing earthquakes, in case of no EQ id found, then display a msg like:  "there is no corresponding EQ to this id"
  if (target_earthquake === null) {
    return <p>Earthquake id:{id} not found. Stay tuned...! </p>;
  }

  // 3. Display earthquake information
  return (
    <section className={styles.section_eq_details}>
      <h2>Earthquake #{target_earthquake.id} Details</h2>

      <InteractiveMap select_earthquake={target_earthquake} />

      <div className={styles.presentation_eq_details}>
        <p>Location: {target_earthquake.location}</p>
        <p>Magnitude: {target_earthquake.magnitude}</p>
        <p>Magnitude type: {target_earthquake.magnitude_type}</p>
        <p>Date: {target_earthquake.event_time}</p>
        <p>Depth: {target_earthquake.depth_km} km</p>
        <p>Latitude: {target_earthquake.latitude} °</p>
        <p>Longitude: {target_earthquake.longitude} °</p>
      </div>

      <Formular id_earthquake={target_earthquake.id} />

      <nav className={styles.navbutton}>
        <Link to="/full_eq_catalog">
          <button className={styles.returnbutton}> ↵ Return </button>
        </Link>
        <button onClick={hDeleteEq}> Delete </button>
      </nav>
    </section>
  );
}

export default Details_eq;
