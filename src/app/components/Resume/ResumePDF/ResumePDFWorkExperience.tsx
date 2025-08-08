import { View } from "@react-pdf/renderer";
import {
  ResumePDFSection,
  ResumePDFBulletList,
  ResumePDFText,
} from "components/Resume/ResumePDF/common";
import { styles, spacing } from "components/Resume/ResumePDF/styles";
import type { ResumeWorkExperience } from "lib/redux/types";

export const ResumePDFWorkExperience = ({
  heading,
  workExperiences,
  themeColor,
}: {
  heading: string;
  workExperiences: ResumeWorkExperience[];
  themeColor: string;
}) => {
  return (
    <ResumePDFSection themeColor={themeColor} heading={heading}>
      {workExperiences.map(({ company, jobTitle, date, descriptions }, idx) => {
        return (
          <View
            key={idx}
            style={idx !== 0 ? { marginTop: spacing["1.5"] } : {}}
          >
            <View
              style={{ ...styles.flexRowBetween, alignItems: "flex-start" }}
            >
              <ResumePDFText
                bold={true}
                style={{ fontSize: "11pt", color: "#000000" }}
              >
                {company}, {jobTitle}
              </ResumePDFText>
              <ResumePDFText style={{ fontSize: "10pt", color: "#000000" }}>
                {date}
              </ResumePDFText>
            </View>

            <View style={{ ...styles.flexCol, marginTop: spacing["0.5"] }}>
              <ResumePDFBulletList items={descriptions} />
            </View>
          </View>
        );
      })}
    </ResumePDFSection>
  );
};
