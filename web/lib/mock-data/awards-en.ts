import type { Award, AwardPrize } from "@/types/saa";
import { awardsVn } from "./awards";

type AwardTranslation = Pick<Award, "shortDescription" | "description" | "unit"> & { prizeNotes: (string | undefined)[] };

const PER_AWARD = "per award";
const MANAGER_SHORT = "Honoring managers with strong management skills who lead their teams";

const translations: Record<string, AwardTranslation> = {
  "top-talent": {
    shortDescription: "Honoring top individuals who excel in every aspect",
    description:
      "The Top Talent award honors well-rounded outstanding individuals – people who continually prove solid expertise and exceptional performance, always deliver value beyond expectations, and are highly appreciated by clients and teammates. Ready to take on any mission the organization entrusts to them, they are a constant source of inspiration, driving motivation and creating a positive influence on the whole team.",
    unit: "Individuals",
    prizeNotes: [PER_AWARD],
  },
  "top-project": {
    shortDescription: "Honoring outstanding projects in every aspect, with remarkable revenue",
    description:
      "The Top Project award honors outstanding project teams with business results beyond expectations, optimal operational efficiency and a dedicated work ethic. These projects have high technical complexity, optimize resources and costs well, propose valuable ideas to clients, deliver exceptional profit and receive positive client feedback. Members strictly follow internal development standards, setting an example of excellence and professionalism.",
    unit: "Teams",
    prizeNotes: [PER_AWARD],
  },
  "top-project-leader": {
    shortDescription: "Honoring managers who inspire and lead projects to breakthroughs,",
    description:
      "The Top Project Leader award honors outstanding project managers – people who combine solid management skills, a strong ability to inspire, and an “Aim High – Be Agile” mindset in every problem and context. Under their leadership, members not only overcome challenges together and reach their goals, but also keep the fire of enthusiasm and the Wasshoi spirit alive, growing into the finest and happier versions of themselves.",
    unit: "Individuals",
    prizeNotes: [PER_AWARD],
  },
  "best-manager": {
    shortDescription: MANAGER_SHORT,
    description:
      "The Best Manager award honors exemplary leaders – people who have led their teams to results beyond expectations, with a remarkable impact on business performance and the sustainable growth of the organization. Under their leadership, teams conquer and master every goal through versatile capabilities, effective collaboration and a flexible mindset for applying technology in the digital age. They inspire their teams to become confident and full of energy, ready to embrace – and even lead – revolutionary change.",
    unit: "Individual",
    prizeNotes: [undefined],
  },
  "signature-2025-creator": {
    shortDescription: MANAGER_SHORT,
    description:
      "The Signature award honors individuals or teams who embody the defining spirit Sun* pursues in each period.\n\nIn 2025, the Signature award honors the Creator - individuals/teams with a proactive and sharp mindset who always see opportunity in challenge and lead the way in action. They are quick to spot problems, swiftly identify them and propose practical solutions that bring clear value to projects, clients or the organization. With a creative mindset and the distinctive “Creator” spirit of Sun*, they not only respond positively to change but also proactively drive improvements, helping shape new standards for how Sun* people create value.",
    unit: "Individual or team",
    prizeNotes: ["for the individual award", "for the team award"],
  },
  mvp: {
    shortDescription: MANAGER_SHORT,
    description:
      "The MVP award honors the most outstanding individual of the year – the face that represents the whole Sun* community. They have shown exceptional capabilities, persistent dedication and far-reaching influence, leaving a strong mark on Sun*'s journey throughout the year.\n\nStanding out not only for their performance and results, they are also a spreading source of inspiration – through their thinking, actions and positive influence on the team. The MVP embodies all the qualities of an exemplary Sun* person and carries a great responsibility: becoming a role model for the people and spirit of Sun*, helping lead the team to new heights.",
    unit: "Individual",
    prizeNotes: [undefined],
  },
};

function translatePrizes(prizes: AwardPrize[], notes: (string | undefined)[]): AwardPrize[] {
  return prizes.map((prize, index) => ({ value: prize.value, note: notes[index] }));
}

export const awardsEn: Award[] = awardsVn.map((award) => {
  const { prizeNotes, ...text } = translations[award.slug];
  return { ...award, ...text, prizes: translatePrizes(award.prizes, prizeNotes) };
});
