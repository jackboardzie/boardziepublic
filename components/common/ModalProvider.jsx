"use client";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useMainContext } from "@/components/context/MainContext";
import { ChevronLeft } from "lucide-react";
import { FaArrowRightLong } from "react-icons/fa6";
import { toast } from "react-hot-toast";
import { Label } from "@/components/ui/label";
import { REGEXP_ONLY_DIGITS_AND_CHARS } from "input-otp";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";

import { Input } from "@/components/ui/input";
import Button from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/card";
import { FaTrash } from "react-icons/fa";
import ApiService from "../../lib/Service";
import Image from "next/image";

import google_icon from "@/public/social-icons/google.png"
import facebook_icon from "@/public/social-icons/facebook.png"
import twitter_icon from "@/public/social-icons/twitter.png"
import microsoft_icon from "@/public/social-icons/microsoft.png"
import apple_icon from "@/public/social-icons/apple.png"


const mediaAccounts = [
  {
    name: "Google",
    icon: google_icon,
    authValue: "google"
  },
  {
    name: "Facebook",
    icon: facebook_icon,
    authValue: "facebook"
  },
  {
    name: "X (Twitter)",
    icon: twitter_icon,
    authValue: "twitter"
  },
  {
    name: "Microsoft",
    icon: microsoft_icon,
    authValue: "microsoft"
  },
  {
    name: "Apple",
    icon: apple_icon,
    authValue: "apple"
  },
]

export default function ModalProvider() {
  const { openModalName, useModal, modalPayload } = useMainContext();

  const [selectedFiles, setSelectedFiles] = useState([]);
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
    userType: "",
  });
  const [otpDialogOpen, setOtpDialogOpen] = useState(true);
  const [err, setErr] = useState("");
  const [fpEmail, setFpEmail] = useState("");
  const [fpStep, setFpStep] = useState(1);
  const [fploader, setFploader] = useState(false);
  const [loginLoader, setLoginLoader] = useState(false);
  // Register User States
  const [step, setStep] = useState(1);
  const [signUpStep, setSignupStep] = useState(1);
  const [loginStep, setLoginStep] = useState(1);
  const [otp, setOtp] = useState("");
  const [registrationData, setRegistrationData] = useState({
    email: "",
    name: "",
    userType: "",
  });
  const [regSubmitBtnLoader, setRegSubmitBtnLoader] = useState(false);
  const [otpButtonLoader, setOtpButtonLoader] = useState(false);
  const [regErr, setRegErr] = useState("");

  const handleFileChange = (event) => {
    if (event.target.files) {
      console.log("File Selected");
      setSelectedFiles([...selectedFiles, ...Array.from(event.target.files)]);
    }
  };

  const removeFile = (index) => {
    setSelectedFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
  };

  const uploadFilesToSpace = useCallback(async () => {
    if (!modalPayload) return null;
  }, [modalPayload]);

  const uploadWorkspaceFiles = async (e) => {
    e.preventDefault();
  };
  const AuthFunc = async (thirdParty) => {
    const userType = registrationData.userType || loginData.userType;
    window.location.href = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/auth/${thirdParty}?userType=${userType}`;
  };

  const onClose = () => {
    setSignupStep(1);
    setLoginStep(1);
    setFpStep(1);
    setLoginData({
      email: "",
      name: "",
      userType: "",
    });
    useModal(null, {});
  };

  const saveToken = async (token) => {
    document.cookie = `authToken=${token}`;
    localStorage.setItem("authToken", token);
    window.location.reload();
  };
  // Login Functions
  const loginRequest = async (e) => {
    e.preventDefault();
    setErr("");
    setLoginLoader(true);
    const res = await ApiService.post("/api/auth/login", loginData);
    if (res.error) {
      setErr(res.error);
      toast.error(`${res.error}`);
      setLoginLoader(false);
    }
    console.log(res);
    if (res.token) {
      saveToken(res.token);
    }
  };

  const signupRequest = async (e) => {
    e.preventDefault();
    if (registrationData.password !== registrationData.cpassword) {
      toast.error("Password Mismatch, Please Confirm Password Correctly!");
      return null;
    }
    setRegSubmitBtnLoader(true);
    try {
      const res = await ApiService.post("/api/auth/signup", registrationData);
      console.log("The Err is ", res);
      if (res.err || res.error) {
        setRegSubmitBtnLoader(false);
        toast.error(`${res.error}`);
        return setRegErr(res.err || res.error);
      }
      setRegErr("");
      useModal("otp");
      setRegSubmitBtnLoader(false);
    } catch (err) {
      console.error(err);
    }
  };

  const otpRequest = async (e) => {
    e.preventDefault();
    setRegErr("");
    try {
      setOtpButtonLoader(true);
      const res = await ApiService.post("/api/auth/checkOTP", {
        email: registrationData.email,
        otp,
      });
      console.log(res);
      if (res.error) {
        setOtp("");
        toast.error(`${res.err || res.error}`);
        setOtpButtonLoader(false);
        return setRegErr(res.err);
      }
      if (res.token) {
        setOtp("");
        saveToken(res.token);
        setOtpButtonLoader(false);
      }
      setOtpButtonLoader(false);
    } catch {
      setOtpButtonLoader(false);
    }
  };

  const fpRequest = async (e) => {
    e.preventDefault();
    setFploader(true);
    try {
      const res = await ApiService.post("/api/auth/forget-password", {
        email: fpEmail,
      });
      console.log("The Err is ", res);
      if (res.error) {
        setFploader(false);
        toast.error(`${res.error}`);
        return setErr(res.error);
      }
      setErr("");
      setFpStep(2);
      setFploader(false);
    } catch (err) {
      console.error("Get Error in FP Request", err);
    }
  };

  return (
    <>
      <Dialog open={openModalName === "login"} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-[425px] lg:max-w-[550px] p-0 max-h-screen overflow-y-auto">
          <div className={"flex flex-col gap-6"}>
            <Card className="overflow-hidden">
              <CardContent className="grid p-0">
                {loginStep == 1 && (
                  <div className="p-4 !py-20">
                    <div className="flex flex-col items-center text-center">
                      <img
                        className="h-8 mb-[8px]"
                        src="/img/general/new-logo.png"
                        alt=""
                      />
                      <p className="text-balance text-gray-800 text-muted-foreground">
                        Login to Your Account - Select your Account Type
                      </p>
                    </div>

                    <div className="grid grid-cols-2 my-10 gap-2 w-full">
                      <div
                        onClick={() => {
                          setLoginData({
                            ...loginData,
                            userType: "signOwner",
                          });
                        }}
                        className={`cursor-pointer hover:scale-105 duration-200 flex flex-col items-center justify-center p-2 rounded-lg shadow-lg ${
                          loginData?.userType == "signOwner"
                            ? "border-4 border-blue-500 bg-white"
                            : "border-2 border-gray-500 bg-gray-200"
                        }`}
                      >
                        <img
                          className="h-[5rem]"
                          src="/img/general/owner.svg"
                          alt=""
                        />
                        <span className="font-normal mt-2 text-lg">
                          Billboard Owner
                        </span>
                      </div>
                      <div
                        onClick={() => {
                          setLoginData({
                            ...loginData,
                            userType: "advertiser",
                          });
                        }}
                        className={`cursor-pointer hover:scale-105 duration-200 flex flex-col items-center justify-center p-2 rounded-lg shadow-lg ${
                          loginData?.userType == "advertiser"
                            ? "border-4 border-blue-500 bg-white"
                            : "border-2 border-gray-500 bg-gray-200"
                        }`}
                      >
                        <img
                          className="h-[5rem]"
                          src="/img/general/advertiser.svg"
                          alt=""
                        />
                        <span className="font-normal mt-2 text-lg">
                          Advertiser
                        </span>
                      </div>
                    </div>
                    <Button
                      onClick={() => {
                        setLoginStep(2);
                      }}
                      disabled={!loginData.userType}
                      className="w-full"
                    >
                      Signin{" "}
                      {loginData.userType &&
                        `as ${
                          loginData.userType == "signOwner"
                            ? "Billboard Owner"
                            : "Advertiser"
                        }`}
                    </Button>
                    <div className="text-center mt-[1rem] text-sm">
                      Don&apos;t have an account?{" "}
                      <button
                        onClick={() => {
                          useModal("signup", {});
                        }}
                        type="button"
                        className="underline underline-offset-4"
                      >
                        Sign Up
                      </button>
                    </div>
                  </div>
                )}
                {loginStep == 2 && (
                  <form onSubmit={loginRequest} className="p-6 lg:p-8">
                    <div className="flex flex-col gap-6">
                      <div className="flex flex-col gap-[10px] items-center text-center mb-[20px]">
                        <img
                          className="h-10"
                          src="/img/general/new-logo.png"
                          alt=""
                        />
                        <p className="text-black text-muted-foreground text-[14px] leading-[18px] max-w-[400px]">
                          Login to Boardzie account with your email address, username, or social media account
                        </p>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="email">Email or Username*</Label>
                        <Input
                          value={loginData.email}
                          onChange={(e) => {
                            setLoginData({
                              ...loginData,
                              email: e.target.value,
                            });
                          }}
                          type="text"
                          placeholder="m@example.com"
                          required
                        />
                      </div>
                      <div className="grid gap-2">
                        <div className="flex items-center">
                          <Label htmlFor="password">Password*</Label>
                        </div>
                        <Input
                          value={loginData.password}
                          onChange={(e) => {
                            setLoginData({
                              ...loginData,
                              password: e.target.value,
                            });
                          }}
                          type="password"
                          className=""
                          placeholder="******"
                          required
                        />
                        <button
                          onClick={() => {
                            useModal("fp");
                          }}
                          type="button"
                          className="ml-auto text-sm underline-offset-2 underline"
                        >
                          Forgot your password?
                        </button>
                      </div>
                      <div className="relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-border">
                        <span className="relative z-10 bg-background px-2 text-muted-foreground">
                          or
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center justify-center gap-4 bg-[#f8f8f8] p-[30px] max-mobile:p-[15px] max-mobile:!gap-[10px]">
                        {mediaAccounts?.map((m) => (
                          <button
                            key={m?.name}
                            onClick={() => {
                              AuthFunc(m?.authValue);
                            }}
                            type="button"
                            className="flex items-center gap-[8px] bg-white px-[15px] py-[5px] rounded-[8px] border w-[124px]"
                          >
                            <Image src={m.icon} alt={`${m.name} - logo`} width={16} height={16} className="w-[16px] h-[16px] " />
                            <div>{m?.name}</div>
                          </button>
                        ))}
                      </div>
                      <div>
                        {/* <div className="text-center text-xs">
                          By clicking continue, you agree to our{" "}
                          <a href="/terms">Terms of Service</a> and{" "}
                          <a href="/terms">Privacy Policy</a>.
                        </div> */}
                        <Button
                          loader={loginLoader}
                          type="submit"
                          className="w-full h-[45px] !rounded-[5px]"
                        >
                          Login
                        </Button>
                      </div>
                      <div className="text-center text-sm">
                        Don&apos;t have an account?{" "}
                        <button
                          onClick={() => {
                            useModal("signup", {});
                          }}
                          type="button"
                          className="underline underline-offset-4"
                        >
                          Sign Up
                        </button>
                      </div>
                    </div>
                  </form>
                )}
                {/* <div className="relative hidden bg-muted md:block">
                  <img
                    src="/img/destinations/1/billboard1.jpg"
                    alt="Image"
                    className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
                  />
                </div> */}
              </CardContent>
            </Card>
          </div>
        </DialogContent>
      </Dialog>
      <Dialog open={openModalName === "signup"} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-[425px] lg:max-w-[550px] p-0 max-h-screen overflow-y-auto">
          <div className={"flex flex-col gap-6"}>
            <div className="">
              <div className="grid p-0">
                {/* <div className="relative hidden bg-muted lg:block">
                  <img
                    src="/img/general/signup_img.avif"
                    alt="Image"
                    className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
                  />
                </div> */}
                {signUpStep == 1 && (
                  <div className="p-4 !py-20">
                    <div className="flex flex-col items-center text-center">
                      <img
                        className="h-8 mb-[8px]"
                        src="/img/general/new-logo.png"
                        alt=""
                      />
                      <p className="text-balance text-gray-800 text-muted-foreground">
                        Create New Account - Select your Account Type
                      </p>
                    </div>

                    <div className="grid grid-cols-2 my-10 gap-2 w-full">
                      <div
                        onClick={() => {
                          setRegistrationData({
                            ...registrationData,
                            userType: "signOwner",
                          });
                        }}
                        className={`cursor-pointer hover:scale-105 duration-200 flex flex-col items-center justify-center p-2 rounded-lg shadow-lg ${
                          registrationData?.userType == "signOwner"
                            ? "border-4 border-blue-500 bg-white"
                            : "border-2 border-gray-500 bg-gray-200"
                        }`}
                      >
                        <img
                          className="h-[5rem]"
                          src="/img/general/owner.svg"
                          alt=""
                        />
                        <span className="font-normal mt-2 text-lg">
                          Billboard Owner
                        </span>
                      </div>
                      <div
                        onClick={() => {
                          setRegistrationData({
                            ...registrationData,
                            userType: "advertiser",
                          });
                        }}
                        className={`cursor-pointer hover:scale-105 duration-200 flex flex-col items-center justify-center p-2 rounded-lg shadow-lg ${
                          registrationData?.userType == "advertiser"
                            ? "border-4 border-blue-500 bg-white"
                            : "border-2 border-gray-500 bg-gray-200"
                        }`}
                      >
                        <img
                          className="h-[5rem]"
                          src="/img/general/advertiser.svg"
                          alt=""
                        />
                        <span className="font-normal mt-2 text-lg">
                          Advertiser
                        </span>
                      </div>
                    </div>
                    <Button
                      onClick={() => {
                        setSignupStep(2);
                      }}
                      disabled={!registrationData.userType}
                      className="w-full"
                    >
                      Continue{" "}
                      {registrationData.userType &&
                        `as ${
                          registrationData.userType == "signOwner"
                            ? "Billboard Owner"
                            : "Advertiser"
                        }`}
                    </Button>
                    <div className="text-center mt-[1rem] text-sm">
                      Already have an account?{" "}
                      <button
                        onClick={() => {
                          useModal("login", {});
                        }}
                        className="underline underline-offset-4"
                      >
                        Login
                      </button>
                    </div>
                  </div>
                )}
                {signUpStep == 2 && (
                  <form
                    onSubmit={signupRequest}
                    className="p-6 lg:p-8 overflow-y-auto"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setSignupStep(1);
                      }}
                      className="flex gap-2 items-center text-gray-500"
                    >
                      <ChevronLeft />
                      Go Back
                    </button>
                    <div className="flex flex-col gap-6">
                      <div className="flex flex-col items-center text-center">
                        <img
                          className="h-8 mb-[8px]"
                          src="/img/general/new-logo.png"
                          alt=""
                        />
                        <p className="text-balance text-gray-800 text-muted-foreground">
                          Create Boardzie Account
                        </p>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="email">User Name</Label>
                        <Input
                          value={registrationData.name}
                          onChange={(e) => {
                            setRegistrationData({
                              ...registrationData,
                              name: e.target.value,
                            });
                          }}
                          type="text"
                          placeholder="Jack Duffy"
                          required
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          value={registrationData.email}
                          onChange={(e) => {
                            setRegistrationData({
                              ...registrationData,
                              email: e.target.value,
                            });
                          }}
                          type="email"
                          placeholder="m@example.com"
                          required
                        />
                      </div>
                      <div className="grid gap-2">
                        <div className="flex items-center">
                          <Label htmlFor="mewpassword">New Password</Label>
                        </div>
                        <Input
                          value={registrationData.password}
                          onChange={(e) => {
                            setRegistrationData({
                              ...registrationData,
                              password: e.target.value,
                            });
                          }}
                          min={8}
                          id="mewpassword"
                          type="password"
                          placeholder="******"
                          required
                        />
                      </div>
                      <div className="grid gap-2">
                        <div className="flex items-center">
                          <Label htmlFor="cpassword">Confirm Password</Label>
                        </div>
                        <Input
                          value={registrationData.cpassword}
                          onChange={(e) => {
                            setRegistrationData({
                              ...registrationData,
                              cpassword: e.target.value,
                            });
                          }}
                          min={8}
                          id="cpassword"
                          type="password"
                          placeholder="******"
                          required
                        />
                      </div>
                      <div className="relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-border">
                        <span className="relative z-10 bg-background px-2 text-muted-foreground">
                          or
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center justify-center gap-4 bg-[#f8f8f8] p-[30px] max-mobile:p-[15px] max-mobile:!gap-[10px]">
                        {mediaAccounts?.map((m) => (
                          <button
                            key={m?.name}
                            onClick={() => {
                              AuthFunc(m?.authValue);
                            }}
                            type="button"
                            className="flex items-center gap-[8px] bg-white px-[15px] py-[5px] rounded-[8px] border w-[124px]"
                          >
                            <Image src={m.icon} alt={`${m.name} - logo`} width={16} height={16} className="w-[16px] h-[16px] " />
                            <div>{m?.name}</div>
                          </button>
                        ))}
                      </div>
                      <div>
                        {/* <div className="text-center text-xs">
                          By clicking continue, you agree to our{" "}
                          <a href="/terms">Terms of Service</a> and{" "}
                          <a href="/terms">Privacy Policy</a>.
                        </div> */}
                        <Button
                          type="submit"
                          loader={regSubmitBtnLoader}
                          className="w-full"
                        >
                          Create Account
                        </Button>
                      </div>
                      <div className="text-center text-sm">
                        Already have an account?{" "}
                        <button
                          onClick={() => {
                            useModal("login", {});
                          }}
                          className="underline underline-offset-4"
                        >
                          Login
                        </button>
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
      <Dialog open={openModalName === "otp"} onOpenChange={otpDialogOpen}>
        <DialogContent
          onInteractOutside={(e) => e.preventDefault()}
          onEscapeKeyDown={(e) => e.preventDefault()}
          className="sm:max-w-[425px] lg:max-w-[550px] p-0 max-h-screen overflow-y-auto"
        >
          <div className={"flex flex-col gap-6"}>
            <div className="">
              <div className="grid p-0">
                {/* <div className="relative hidden bg-muted lg:block">
                  <img
                    src="/img/general/signup_img.avif"
                    alt="Image"
                    className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
                  />
                </div> */}
                <form
                  onSubmit={signupRequest}
                  className="p-6 lg:p-8 overflow-y-auto"
                >
                  <div className="w-full h-full  flex flex-col items-center justify-center !text-center">
                    <div className="mb-2 text-[36px] leading-[44px] font-bold">
                      Verifty the OTP{" "}
                    </div>
                    <div className="text-gray-500 text-[16px] leading-[24px] max-w-[300px]">
                      Check your Email to verify the OTP sent to your given
                      Email Account
                    </div>
                    <div className="max-w-fit margin-auto">
                      <div className="mt-4 mb-8">
                        <InputOTP
                          maxLength={6}
                          pattern={REGEXP_ONLY_DIGITS_AND_CHARS}
                          value={otp}
                          onChange={(value) => setOtp(value)}
                        >
                          <InputOTPGroup>
                            <InputOTPSlot index={0} />
                            <InputOTPSlot index={1} />
                            <InputOTPSlot index={2} />
                            <InputOTPSlot index={3} />
                            <InputOTPSlot index={4} />
                          </InputOTPGroup>
                        </InputOTP>
                        {/* <OTPInput otp={otp} setOtp={setOtp} /> */}
                      </div>
                      {regErr && (
                        <div className="text-red-500 mt-2 mb-2">{regErr}</div>
                      )}
                      <Button
                        disabled={otp.length !== 5}
                        loader={otpButtonLoader}
                        onClick={otpRequest}
                        className="link inline-flex justify-center items-center gap-2 py-4 px-6 bg-primary-key !rounded-[5px] font-bold text-white w-full duration-200 transition-all group"
                      >
                        <span>Submit</span>
                        <span className="group-hover:animate-[toRightFromLeft_0.3s_forwards] text-white text-[16px]">
                          <FaArrowRightLong />
                        </span>
                      </Button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
      <Dialog
        open={openModalName === "fp"}
        onOpenChange={(event) => {
          setFpStep(1);
          onClose(event);
        }}
      >
        <DialogContent className="sm:max-w-[425px] lg:max-w-[550px] p-0 max-h-screen overflow-y-auto">
          <div className={"flex flex-col gap-6"}>
            <div className="">
              <div className="grid p-0">
                {/* <div className="relative hidden bg-muted lg:block">
                  <img
                    src="/img/general/signup_img.avif"
                    alt="Image"
                    className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
                  />
                </div> */}
                <div className="p-6 lg:p-8 overflow-y-auto">
                  <div className="w-full flex flex-col items-center justify-center !text-center">
                    <div className="mb-2 text-[36px] leading-[44px] font-bold">
                      Reset Your Password
                    </div>
                    <div className="text-gray-500 text-[16px] leading-[24px] max-w-[300px]">
                      Please Enter your Account Email to get Password Reset
                      Instructions
                    </div>
                  </div>
                  {fpStep == 1 && (
                    <form
                      onSubmit={fpRequest}
                      className="p-6 lg:p-8 w-full overflow-y-auto"
                    >
                      <div className="grid gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          value={fpEmail}
                          onChange={(e) => {
                            setFpEmail(e.target.value);
                          }}
                          type="email"
                          placeholder="jack@example.com"
                          required
                        />
                      </div>

                      {regErr && (
                        <div className="text-red-500 mt-2 mb-2">{regErr}</div>
                      )}
                      <Button
                        loader={fploader}
                        type="submit"
                        className="link inline-flex justify-center items-center gap-2 py-4 px-6 bg-primary-key !rounded-[5px] font-bold text-white w-full duration-200 transition-all group"
                      >
                        <span>Continue</span>
                        <span className="group-hover:animate-[toRightFromLeft_0.3s_forwards] text-white text-[16px]">
                          <FaArrowRightLong />
                        </span>
                      </Button>
                    </form>
                  )}
                  {fpStep == 2 && (
                    <div className="p-6 lg:p-8 py-28 overflow-y-auto">
                      <strong>Instructions Sent✅</strong> <br />
                      Check your Mailbox to reset Your Password
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
