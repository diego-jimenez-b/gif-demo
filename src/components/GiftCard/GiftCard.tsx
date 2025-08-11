import type { IGif } from "@/service";
import s from "./GiftCard.module.scss";

interface IProps {
  gif: IGif;
}

const GiftCard = ({ gif }: IProps) => {
  return (
    <div className={s.card}>
      <img
        className={s.img}
        src={gif.images.fixed_height.url}
        alt={gif.alt_text}
      />
    </div>
  );
};

export default GiftCard;
