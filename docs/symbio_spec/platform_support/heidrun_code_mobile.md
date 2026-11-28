# Heidrun Code Mobile browser support

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred support rules with source evidence
- Related framing: [Platform Support](README.md)
- Related issue: [issue 1169](https://github.com/heidrun-org/heidrun_code/issues/1169)

## 0. Introduction

### 0.1. Scope

This page records browser requirements for the [Heidrun Code Mobile screens](../user_interface/heidrun_code_mobile.md).

## 1. Notifications and speech recognition

The documented notification environment is Chrome on Android at a secure web address, with browser permission and a registered service worker. The service worker does not cache pages or intercept page requests. The [Mobile access notification design](../../mobile_access/mobile_access.md#notifications) describes the supported setup and the real-phone checks still needed. [Notification request](https://github.com/heidrun-org/heidrun_code/issues/581)

The Microphone button depends on the browser’s speech recognition interface. The [Mobile access security reference](../../mobile_access/heidrun_code_mobile_security.md) records the role of the phone browser in transcribing speech.
