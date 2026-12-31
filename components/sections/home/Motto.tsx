import CallButton from "@/components/ui/CallButton";
import Heading from "@/components/ui/Heading";
import type { Dictionary } from "@/lib/i18n/types";

export default function Motto({ t }: { t: Dictionary }) {
  const { text, ...heading } = t.motto;

  return (
    <div className="verse-church motto">
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <div className="verse-church-content">
              <Heading {...heading}>
                <p className="wow fadeInUp" data-wow-delay="0.25s">
                  {text}
                </p>
              </Heading>
              <div className="wow fadeInUp" data-wow-delay="0.5s">
                <CallButton label={t.callNow} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
