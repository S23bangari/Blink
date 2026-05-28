import Image from "next/image";
import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="w-full bg-white">
      <div className="relative w-full h-80 md:h-96">
        <Image
          src="/privacy-policy.jpg"
          alt="Privacy Policy"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <h1 className="absolute inset-0 flex items-center justify-center text-4xl font-bold text-white text-center drop-shadow-lg">
          Privacy Policy
        </h1>
      </div>
      <div className="max-w-5xl mx-auto px-4 py-10">
        <section className=" text-gray-800">
          <h1 className="text-black text-center text-3xl font-semibold mb-8">
            Privacy Policy
          </h1>
          <h1 className="text-black font-semibold text-xl mb-2">Who we are</h1>
          <p className="text-gray-800 mb-6">
            <strong>Suggested text: </strong> Our website address is:
            www.Kanholidays.com
          </p>
          <h1 className="text-black font-semibold text-xl mb-2">Comments</h1>
          <p className="text-gray-800 mb-6">
            <strong>Suggested text: </strong>When visitors leave comments on the
            site we collect the data shown in the comments form, and also the
            visitor’s IP address and browser user agent string to help spam
            detection. 
          </p>
          <p className="text-gray-800 mb-6">
            An anonymized string created from your email address (also called a
            hash) may be provided to the Gravatar service to see if you are
            using it. The Gravatar service privacy policy is available here:
            https://automattic.com/privacy/. After approval of your comment,
            your profile picture is visible to the public in the context of your
            comment.
          </p>
          <h1 className="text-black font-semibold text-xl mb-2">Media</h1>
          <p className="text-gray-800 mb-6">
            <strong>Suggested text: </strong>If you upload images to the
            website, you should avoid uploading images with embedded location
            data (EXIF GPS) included. Visitors to the website can download and
            extract any location data from images on the website.
          </p>
          <h1 className="text-black font-semibold text-xl mb-2">Cookies</h1>
          <p className="text-gray-800 mb-4">
            <strong>Suggested text: </strong>If you leave a comment on our site
            you may opt-in to saving your name, email address and website in
            cookies. These are for your convenience so that you do not have to
            fill in your details again when you leave another comment. These
            cookies will last for one year.
          </p>
          <p className="text-gray-800 mb-4">
            If you visit our login page, we will set a temporary cookie to
            determine if your browser accepts cookies. This cookie contains no
            personal data and is discarded when you close your browser.
          </p>
          <p className="text-gray-800 mb-4">
            When you log in, we will also set up several cookies to save your
            login information and your screen display choices. Login cookies
            last for two days, and screen options cookies last for a year. If
            you select “Remember Me”, your login will persist for two weeks. If
            you log out of your account, the login cookies will be removed.
          </p>
          <p className="text-gray-800 mb-6">
            If you edit or publish an article, an additional cookie will be
            saved in your browser. This cookie includes no personal data and
            simply indicates the post ID of the article you just edited. It
            expires after 1 day.
          </p>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
