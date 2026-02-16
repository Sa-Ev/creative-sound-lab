import MeladzePhoto from "src/assets/images/Meladze.jpg";
import SuvorovaPhoto from "src/assets/images/Suvorova.jpg";
import SyabroPhoto from "src/assets/images/Syabro.jpg";
import YasinskyPhoto from "src/assets/images/Yasinskiy.png";
import {FeedbackItem} from "src/components/feedback/Types";
export const allFeedbacks: FeedbackItem[] = [
  {
    id: 1,
    author: "Konstantin Meladze",
    authorName: "Konstantin Meladze",
    authorTitle: "Komponist, Produzent (Valeriy Meladze, Vera Brezhneva, VIA Gra, MBAND)",
    rating: 6,
    // eslint-disable-next-line
    text: "Sergiy Grachov ist ein vielseitiger Arrangeur, der ein außergewöhnliches Gespür für unterschiedlichste Musikstile hat. Er ist neugierig, stets am Puls der Zeit, ein Perfektionist, der nie aufhört, nach Höherem zu streben. Ein talentierter, intelligenter Musiker – und zudem ein Mensch mit großem Herzen.",
    photoUrl: MeladzePhoto,
  },
  {
    id: 2,
    author: "Mikhail Yasinsky",
    authorName: "Mikhail Yasinsky",
    // eslint-disable-next-line
    authorTitle: "Geschäftsführender Produzent, Secret Service Entertainment Agency (Loboda, Olya Polyakova, Max Barskih, Alan Badoev)",
    rating: 6,
    // eslint-disable-next-line
    text: "Die Zusammenarbeit mit Sergiy ist für Musiker und Produzenten eine seltene Kombination aus Qualität, Marktverständnis, Professionalität und Verlässlichkeit. Diskussionen oder Missverständnisse gab es nie – wir fanden immer schnell den richtigen Weg und das gemeinsame Ziel. Fast alle Produktionen, die Sergiy für meine Künstler gemacht hat, waren im Radio erfolgreich und klangen auf der Bühne tadellos. Seine Meinung hat für mich großes Gewicht. Selbst wenn ich mit anderen Studios arbeite, hole ich mir gerne seinen Rat – frei von Eitelkeiten und Emotionen, was in unserer Branche eine echte Seltenheit ist.",
    photoUrl: YasinskyPhoto,
  },
  {
    id: 3,
    author: "Dasha Suvorova",
    authorName: "Dasha Suvorova",
    authorTitle: "Künstlerin, Sängerin, Komponistin",
    rating: 6,
    // eslint-disable-next-line
    text: "Über Sergiy sprechen seine Werke mehr als Worte. Seine Professionalität steht außer Frage – er hat längst bewiesen, was er kann. Für mich zählt er zu den wirklich großen Persönlichkeiten in unserem Geschäft. Ihm begegne ich immer mit Respekt und Freude.",
    photoUrl: SuvorovaPhoto,
  },
  {
    id: 4,
    author: "Anatoliy Syabro",
    authorName: "Anatoliy Syabro",
    authorTitle: "Leiter der Abteilung für Unterhaltungsprojekte des TV-Senders “Ukraine”",
    rating: 6,
    // eslint-disable-next-line
    text: "Sergiy besitzt eine außergewöhnliche kreative Intuition, versteht die Wünsche seiner Auftraggeber und hat ein sicheres Gespür für das Publikum. Ein talentierter Musiker, professioneller Produzent und verlässlicher Partner, der Deadlines stets einhält. Mit ihm zu arbeiten ist eine echte Bereicherung.",
    photoUrl: SyabroPhoto,
  },
];
