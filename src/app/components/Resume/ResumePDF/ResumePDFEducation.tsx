import { View } from "@react-pdf/renderer";
import {
  ResumePDFSection,
  ResumePDFBulletList,
  ResumePDFText,
} from "components/Resume/ResumePDF/common";
import { styles, spacing } from "components/Resume/ResumePDF/styles";
import type { ResumeEducation } from "lib/redux/types";

export const ResumePDFEducation = ({
  heading,
  educations,
  themeColor,
  showBulletPoints,
}: {
  heading: string;
  educations: ResumeEducation[];
  themeColor: string;
  showBulletPoints: boolean;
}) => {
  return (
    <ResumePDFSection themeColor={themeColor} heading={heading}>
      {educations.map(({ school, degree, date, gpa, descriptions }, idx) => {
        console.log("edd", educations[idx]);

        // Clean the degree and GPA fields to remove any "Relevant Coursework" text
        const cleanDegree = degree
          .replace(/Relevant Coursework:.*/i, "")
          .trim();
        const cleanGpa = gpa
          ? gpa.replace(/Relevant Coursework:.*/i, "").trim()
          : "";

        return (
          <View key={idx} style={idx !== 0 ? { marginTop: spacing["4"] } : {}}>
            {/* First line: School */}
            <View>
              <ResumePDFText
                bold={true}
                style={{ fontSize: "11pt", color: "#000000" }}
              >
                {school}
              </ResumePDFText>
            </View>

            {/* Second line: Degree | GPA and Date */}
            <View
              style={{
                marginTop: spacing["1"],
                ...styles.flexRowBetween,
                alignItems: "flex-start",
              }}
            >
              <ResumePDFText style={{ fontSize: "10pt", color: "#000000" }}>
                {cleanDegree}
                {cleanGpa && ` | GPA: ${cleanGpa}`}
              </ResumePDFText>
              <ResumePDFText style={{ fontSize: "10pt", color: "#000000" }}>
                {date}
              </ResumePDFText>
            </View>

            {/* Third line: Description */}
            {descriptions.length > 0 && (
              <View style={{ marginTop: spacing["1"] }}>
                <ResumePDFText
                  style={{
                    fontSize: "9pt",
                    color: "#000000",
                  }}
                >
                  {descriptions.map((desc) => desc.trim()).join("")}
                </ResumePDFText>
              </View>
            )}
          </View>
        );
      })}
    </ResumePDFSection>
  );
};
