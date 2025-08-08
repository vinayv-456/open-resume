import { View } from "@react-pdf/renderer";
import {
  ResumePDFIcon,
  type IconType,
} from "components/Resume/ResumePDF/common/ResumePDFIcon";
import { styles, spacing } from "components/Resume/ResumePDF/styles";
import {
  ResumePDFLink,
  ResumePDFSection,
  ResumePDFText,
} from "components/Resume/ResumePDF/common";
import type { ResumeProfile } from "lib/redux/types";

export const ResumePDFProfile = ({
  profile,
  themeColor,
  isPDF,
}: {
  profile: ResumeProfile;
  themeColor: string;
  isPDF: boolean;
}) => {
  const { name, email, phone, url, summary, location } = profile;
  const iconProps = { email, phone, location, url };

  // Filter out empty values and create contact items
  const contactItems = Object.entries(iconProps)
    .filter(([key, value]) => value)
    .map(([key, value]) => ({ key, value }));

  return (
    <ResumePDFSection style={{ marginTop: spacing["4"] }}>
      {/* Centered Name */}
      <View
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: spacing["1"],
        }}
      >
        <ResumePDFText
          bold={true}
          style={{
            fontSize: "24pt",
            letterSpacing: "0.5pt",
            color: "#000000",
          }}
        >
          {name.toUpperCase()}
        </ResumePDFText>
      </View>
      <View
        style={{
          ...styles.flexRowBetween,
          flexWrap: "wrap",
          marginTop: spacing["0.5"],
        }}
      >
        {Object.entries(iconProps).map(([key, value]) => {
          if (!value) return null;

          let iconType = key as IconType;
          if (key === "url") {
            if (value.includes("github")) {
              iconType = "url_github";
            } else if (value.includes("linkedin")) {
              iconType = "url_linkedin";
            }
          }

          const shouldUseLinkWrapper = ["email", "url", "phone"].includes(key);
          const Wrapper = ({ children }: { children: React.ReactNode }) => {
            if (!shouldUseLinkWrapper) return <>{children}</>;

            let src = "";
            switch (key) {
              case "email": {
                src = `mailto:${value}`;
                break;
              }
              case "phone": {
                src = `tel:${value.replace(/[^\d+]/g, "")}`; // Keep only + and digits
                break;
              }
              default: {
                src = value.startsWith("http") ? value : `https://${value}`;
              }
            }

            return (
              <ResumePDFLink src={src} isPDF={isPDF}>
                {children}
              </ResumePDFLink>
            );
          };

          return (
            <View
              key={key}
              style={{
                ...styles.flexRow,
                alignItems: "center",
                gap: spacing["1"],
              }}
            >
              <ResumePDFIcon type={iconType} isPDF={isPDF} />
              <Wrapper>
                <ResumePDFText>{value}</ResumePDFText>
              </Wrapper>
            </View>
          );
        })}
      </View>
      {/* Summary if provided */}
      {summary && (
        <View style={{ alignItems: "center", marginBottom: spacing["3"] }}>
          <ResumePDFText
            style={{ textAlign: "center", fontSize: "10pt", color: "#000000" }}
          >
            {summary}
          </ResumePDFText>
        </View>
      )}
    </ResumePDFSection>
  );
};
