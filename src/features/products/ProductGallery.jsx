import { useState, useEffect } from "react";
import { SafeImage } from "../../components/ui";
import styles from "./Products.module.css";

export default function ProductGallery({ images = [], titre = "Produit" }) {
  const [indexActif, setIndexActif] = useState(0);

  useEffect(() => {
    setIndexActif(0);
  }, [images]);

  const liste = images.length > 0 ? images : [""];
  const imagePrincipale = liste[indexActif] ?? liste[0];

  return (
    <div className={styles.gallery}>
      <div className={styles.mainImageWrap}>
        <SafeImage
          src={imagePrincipale}
          alt={titre}
          className={styles.mainImage}
        />
      </div>

      {liste.length > 1 && (
        <div className={styles.thumbnails} role="list" aria-label="Miniatures du produit">
          {liste.map((img, idx) => (
            <button
              key={`${img}-${idx}`}
              type="button"
              className={`${styles.thumbBtn} ${
                idx === indexActif ? styles.thumbActive : ""
              }`}
              onClick={() => setIndexActif(idx)}
              aria-label={`Voir image ${idx + 1} de ${titre}`}
              aria-pressed={idx === indexActif}
            >
              <SafeImage
                src={img}
                alt={`${titre} vue ${idx + 1}`}
                className={styles.thumbImg}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
