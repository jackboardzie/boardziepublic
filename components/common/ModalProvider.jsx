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
        <DialogContent className="sm:max-w-[425px] lg:max-w-[900px] p-0 max-h-screen overflow-y-auto">
          <div className={"flex flex-col gap-6"}>
            <Card className="overflow-hidden">
              <CardContent className="grid p-0 lg:grid-cols-2">
                {loginStep == 1 && (
                  <div className="p-4 !py-20">
                    <div className="flex flex-col items-center text-center">
                      <img
                        className="h-12"
                        src="/img/general/logo.png"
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
                      <div className="flex flex-col items-center text-center">
                        <img
                          className="h-12"
                          src="/img/general/logo.png"
                          alt=""
                        />
                        <p className="text-balance text-gray-800 text-muted-foreground">
                          Login to your Boardzie account
                        </p>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          value={loginData.email}
                          onChange={(e) => {
                            setLoginData({
                              ...loginData,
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
                          <Label htmlFor="password">Password</Label>
                          <button
                            onClick={() => {
                              useModal("fp");
                            }}
                            type="button"
                            className="ml-auto text-sm underline-offset-2 hover:underline"
                          >
                            Forgot your password?
                          </button>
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
                      </div>
                      <div>
                        <div className="text-center text-xs">
                          By clicking continue, you agree to our{" "}
                          <a href="/terms">Terms of Service</a> and{" "}
                          <a href="/terms">Privacy Policy</a>.
                        </div>
                        <Button
                          loader={loginLoader}
                          type="submit"
                          className="w-full"
                        >
                          Login
                        </Button>
                      </div>
                      <div className="relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-border">
                        <span className="relative z-10 bg-background px-2 text-muted-foreground">
                          Or continue with
                        </span>
                      </div>
                      <div className="flex justify-center gap-4">
                        <Button
                          onClick={() => {
                            AuthFunc("google");
                          }}
                          type="button"
                          className="w-9"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                          >
                            <path
                              d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                              fill="currentColor"
                            />
                          </svg>
                          <span className="sr-only">Login with Google</span>
                        </Button>
                        {/* <Button className="w-9">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                        >
                          <path
                            d="M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z"
                            fill="currentColor"
                          />
                        </svg>
                        <span className="sr-only">Login with Meta</span>
                      </Button> */}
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
                <div className="relative hidden bg-muted md:block">
                  <img
                    src="/img/destinations/1/billboard1.jpg"
                    alt="Image"
                    className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </DialogContent>
      </Dialog>
      <Dialog open={openModalName === "signup"} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-[425px] lg:max-w-[900px] p-0 max-h-screen overflow-y-auto">
          <div className={"flex flex-col gap-6"}>
            <div className="">
              <div className="grid p-0 lg:grid-cols-2">
                <div className="relative hidden bg-muted lg:block">
                  <img
                    src="/img/general/signup_img.avif"
                    alt="Image"
                    className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
                  />
                </div>
                {signUpStep == 1 && (
                  <div className="p-4 !py-20">
                    <div className="flex flex-col items-center text-center">
                      <img
                        className="h-12"
                        src="/img/general/logo.png"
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
                          className="h-12"
                          src="/img/general/logo.png"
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
                      <div>
                        <div className="text-center text-xs">
                          By clicking continue, you agree to our{" "}
                          <a href="/terms">Terms of Service</a> and{" "}
                          <a href="/terms">Privacy Policy</a>.
                        </div>
                        <Button
                          type="submit"
                          loader={regSubmitBtnLoader}
                          className="w-full"
                        >
                          Create Account
                        </Button>
                      </div>
                      <div className="relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-border">
                        <span className="relative z-10 bg-background px-2 text-muted-foreground">
                          Or continue with
                        </span>
                      </div>
                      <div className="flex justify-center gap-4">
                        {/* <Button className="w-9">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                        >
                          <path
                            d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"
                            fill="currentColor"
                          />
                        </svg>
                        <span className="sr-only">Login with Apple</span>
                      </Button> */}
                        <Button
                          onClick={() => {
                            AuthFunc("google");
                          }}
                          type="button"
                          className="w-9"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                          >
                            <path
                              d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                              fill="currentColor"
                            />
                          </svg>
                          <span className="sr-only">Login with Google</span>
                        </Button>
                        {/* <Button className="w-9">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                        >
                          <path
                            d="M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z"
                            fill="currentColor"
                          />
                        </svg>
                        <span className="sr-only">Login with Meta</span>
                      </Button> */}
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
          className="sm:max-w-[425px] lg:max-w-[900px] p-0 max-h-screen overflow-y-auto"
        >
          <div className={"flex flex-col gap-6"}>
            <div className="">
              <div className="grid p-0 lg:grid-cols-2">
                <div className="relative hidden bg-muted lg:block">
                  <img
                    src="/img/general/signup_img.avif"
                    alt="Image"
                    className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
                  />
                </div>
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
        <DialogContent className="sm:max-w-[425px] lg:max-w-[900px] p-0 max-h-screen overflow-y-auto">
          <div className={"flex flex-col gap-6"}>
            <div className="">
              <div className="grid p-0 lg:grid-cols-2">
                <div className="relative hidden bg-muted lg:block">
                  <img
                    src="/img/general/signup_img.avif"
                    alt="Image"
                    className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
                  />
                </div>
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
