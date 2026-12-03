
const announcement = (
  <>
    <span className="announcement-brand">Kudumbam Loyalty Pass</span>
    <span className="announcement-offer">20% OFF</span>
    <span>Earn 20% discount once you complete 9 delightful visits.</span>
    <span className="announcement-separator">✦</span>
    <span>An exclusive reward for returning customers.</span>
    <span className="announcement-separator">✦</span>
  </>
);

export default function AnnouncementBar() {
  return (
    <div className="announcement-bar" aria-label="Kudumbam Loyalty Pass">
      <div className="announcement-track" aria-hidden="true">
        <div className="announcement-content">{announcement}</div>
        <div className="announcement-content">{announcement}</div>
      </div>
    </div>
  );
}
