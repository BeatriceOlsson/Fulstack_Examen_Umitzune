import "./banner.css";

function Banner({ bannerDesktop = null, altText = "" }) {
  return (
    <div className="bannerContainer">
      {bannerDesktop !== null ? (
        <img src={bannerDesktop} alt={altText} className="bannerImage" />
      ) : (
        <img
          src="/il_1588xN.6850263878_jxnn.jpg"
          alt="Banner på"
          className="bannerImage"
        />
      )}
    </div>
  );
}

export default Banner;
