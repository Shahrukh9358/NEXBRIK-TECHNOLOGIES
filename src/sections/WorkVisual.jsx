import { BillingMock, ClinicMock, MenuMock } from "../components/Mockups";

const MOCKS = { clinic: ClinicMock, menu: MenuMock, billing: BillingMock };

/** Real screenshot when the project has `image`, otherwise the sample screen. */
export default function WorkVisual({ w }) {
  if (w.image) return <img className="work-img" src={w.image} alt={`${w.title} screenshot`} loading="lazy" />;
  const M = MOCKS[w.mock];
  return <M />;
}
