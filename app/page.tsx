"use client";

import * as PusherPushNotifications from "@pusher/push-notifications-web";
import PushNotifications from "@pusher/push-notifications-web";

export default function Home() {
  const beamsClient = new PusherPushNotifications.Client({
    instanceId: "8cba5ec0-94db-41d0-b3f4-529581e97d81",
  });

  beamsClient //
    .start() //
    .then(() => beamsClient.getDeviceId())
    .then((deviceId) =>
      console.log("Successfully registered with Beams. Device ID:", deviceId),
    )
    .then(() => beamsClient.addDeviceInterest("eibbeisboceo")) //
    .then(() => beamsClient.getDeviceInterests())
    .then((interests) => console.log("Current interests:", interests)) //
    .catch(console.error); //

  return (
    <>
      <div className="container mx-auto px-4 ">
        <h1>Hello word</h1>
        <p>This is a content to make our page longer</p>
        <div className="w-full h-screen bg-green-300"></div>
        <p>Lorem Ipsum is simply dummy text ...</p>
      </div>
    </>
  );
}
