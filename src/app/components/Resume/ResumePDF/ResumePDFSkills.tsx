import { View } from "@react-pdf/renderer";
import {
  ResumePDFSection,
  ResumePDFText,
  ResumePDFBulletList,
} from "components/Resume/ResumePDF/common";
import { styles, spacing } from "components/Resume/ResumePDF/styles";
import type { ResumeSkills } from "lib/redux/types";

export const ResumePDFSkills = ({
  heading,
  skills,
  themeColor,
  showBulletPoints,
}: {
  heading: string;
  skills: ResumeSkills;
  themeColor: string;
  showBulletPoints: boolean;
}) => {
  const { featuredSkills, descriptions } = skills;

  // Get featured skills that have content
  const validFeaturedSkills = featuredSkills.filter(
    ({ skill }) => skill && skill.trim() !== ""
  );

  // Get descriptions that have content
  const validDescriptions = descriptions.filter(
    (desc) => desc && desc.trim() !== ""
  );

  return (
    <ResumePDFSection themeColor={themeColor} heading={heading}>
      <View style={{ ...styles.flexCol, gap: spacing["2"] }}>
        {/* Display featured skills as categories if they exist */}
        {validFeaturedSkills.length > 0 && (
          <View style={{ ...styles.flexCol, gap: spacing["1"] }}>
            {validFeaturedSkills.map(({ skill, rating }, idx) => (
              <View
                key={idx}
                style={{ ...styles.flexRow, alignItems: "flex-start" }}
              >
                <ResumePDFText
                  bold={true}
                  style={{
                    fontSize: "10pt",
                    marginRight: spacing["1"],
                    color: "#000000",
                  }}
                >
                  {skill}:
                </ResumePDFText>
                <ResumePDFText
                  style={{ fontSize: "10pt", flex: 1, color: "#000000" }}
                >
                  {validDescriptions[idx] || ""}
                </ResumePDFText>
              </View>
            ))}
          </View>
        )}

        {/* Display skills as bullet points (main content) */}
        {validDescriptions.length > 0 && (
          <View style={{ marginTop: spacing["1"] }}>
            <ResumePDFBulletList items={validDescriptions} />
          </View>
        )}
      </View>
    </ResumePDFSection>
  );
};
