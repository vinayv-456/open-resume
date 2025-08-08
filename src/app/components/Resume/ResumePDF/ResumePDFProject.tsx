import { View } from "@react-pdf/renderer";
import {
  ResumePDFSection,
  ResumePDFBulletList,
  ResumePDFText,
} from "components/Resume/ResumePDF/common";
import { styles, spacing } from "components/Resume/ResumePDF/styles";
import type { ResumeProject } from "lib/redux/types";

export const ResumePDFProject = ({
  heading,
  projects,
  themeColor,
}: {
  heading: string;
  projects: ResumeProject[];
  themeColor: string;
}) => {
  return (
    <ResumePDFSection themeColor={themeColor} heading={heading}>
      {projects.map(({ project, date, descriptions }, idx) => {
        return (
          <View key={idx} style={idx !== 0 ? { marginTop: spacing["1"] } : {}}>
            <View
              style={{ ...styles.flexRowBetween, alignItems: "flex-start" }}
            >
              <View style={{ flex: 1, marginRight: spacing["2"] }}>
                <ResumePDFText
                  bold={true}
                  style={{ fontSize: "11pt", color: "#000000" }}
                >
                  {project}
                </ResumePDFText>
              </View>
              <ResumePDFText
                style={{
                  fontSize: "10pt",
                  color: "#000000",
                  flexShrink: 0,
                }}
              >
                {date}
              </ResumePDFText>
            </View>

            {/* Project description on third line */}
            {descriptions.length > 0 && (
              <View style={{ ...styles.flexCol, marginTop: spacing["1.5"] }}>
                <ResumePDFBulletList items={descriptions} />
              </View>
            )}
          </View>
        );
      })}
    </ResumePDFSection>
  );
};
