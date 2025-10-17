// Src/components/MusicLoader/MusicLoader.tsx

import React from "react";
import {DEFAULT_LOADER_SIZE} from "src/components/constant/constant";
import {MusicNoteSvg} from "src/components/MusicLoader/MusicNoteSvg";
import styles from "src/components/MusicLoader/MusicLoader.module.scss";

interface MusicLoaderProps {
    size?: number;
    color?: string;
}

export const MusicLoader: React.FC<MusicLoaderProps> = ({
  size = DEFAULT_LOADER_SIZE,
  color = "#f4f0f2ff",
}) => {
  return (
    <div
      className={styles.loader}
      style={{width: size, height: size}}
    >
      <MusicNoteSvg
        color={color}
        animationClassName={styles.complexMusicNote}
      />
    </div>
  );
};
