# Heidrun Code Dashboard on the local network

- Created: 28 November 2026
- Last updated: 28 November 2026
- Status: Transferred rules with source evidence
- Related framing: [Platform Support](README.md)
- Related issue: [issue 1168](https://github.com/heidrun-org/heidrun_code/issues/1168)

## 0. Introduction

### 0.1. Scope

The [Heidrun Code Dashboard on the local network](../glossary/heidrun_code_dashboard.md#13-heidrun-code-dashboard-on-the-local-network) is a read-only browser view for a phone or tablet used as a second screen. The sections below describe setup, network boundaries, and browser capabilities. See the [Dashboard controls](../user_interface/heidrun_code_dashboard.md) and [conversion record](../migration_reference/dashboard_data_conversion.md).

## 1. Settings and pairing

The **Dashboard** section of the Settings window follows **Coding agents**. The Settings sidebar and section title say **Dashboard**. The introduction, **Show the dashboard on the local network** switch, and its Information card refer to **the dashboard**. The switch is off by default.

While the enabled server is listening and has a local address, the section shows a scannable QR code and the same address as text under **Address of the page**, with a copy button. **Make a new pairing key** immediately invalidates the previous key, including for browsers still presenting that key. Treat the address as private because it contains the key. The section describes plain HTTP, the touch that lets the page keep the display awake, and the incoming-connection prompt that macOS may show on first use. The section reports when the server cannot listen, for example if its port is in use (`cannotListen`), or the computer has no usable local network address (`noNetwork`). [Settings implementation](../../../packages/apps/web_frontend/src/components/settings/SettingsHeidrunCodeDashboardSection.vue), [local network request](https://github.com/heidrun-org/heidrun_code/issues/978), [Settings wording](https://github.com/heidrun-org/heidrun_code/issues/993), [Dashboard section title](https://github.com/heidrun-org/heidrun_code/issues/996).

## 2. Network and access boundaries

### 2.1. Reachability and saved settings

The enabled listener accepts plain HTTP on the computer's IPv4 interfaces. Turning the switch off or quitting Heidrun Code stops the listener. Heidrun Code provides no internet service or tunnel for this feature. Reachability depends on the surrounding network and firewall. The [Heidrun Code Mobile access documentation](../../mobile_access/mobile_access.md) describes the separate server on the computer's loopback address behind the ngrok tunnel.

The first start obtains a free port from the system. Heidrun Code saves the switch, port, and key in its installation's data folder with user-only file permissions. Heidrun Code and Heidrun Code Development use separate settings files and each selects its own port. Restart reuses the saved port and key, so the pairing address still works when the computer keeps its address and the saved port is available. The page address uses the IPv4 address of the interface selected by the system, usually Wi-Fi. [Saved configuration](../../../packages/auxiliary/heidrun_code_dashboard_server/src/config.rs), [listener](../../../packages/auxiliary/heidrun_code_dashboard_server/src/server.rs), [application installations](../../architecture/application_installations.md).

### 2.2. Protected reads

The browser opens `http://<computer-address>:<port>/heidrun_code_dashboard?key=<pairing-key>`. A valid key from the page address is saved in the `heidrun_code_dashboard_key` cookie for later requests. The cookie has the `HttpOnly` and `SameSite=Strict` attributes. The page, its state, and its files require a valid key. Without one, the server returns a short denial without Dashboard content. Ten requests with a missing or wrong key that pass the header checks lock out wrong keys for one minute. Successful requests leave the bad-attempt count unchanged. A valid key still works during the lock when the request satisfies the remaining checks.

The `Host` header must contain an IPv4 address and the listener's port. A host name is refused even with a valid key. If an `Origin` header is present, it must match the plain HTTP origin of that host and port. Only `GET` and `HEAD` are supported. The server has no route to enter text in a Pane, start a coding agent, or change Heidrun Code state. The application log records access denials and the pairing lock without keys or addresses. [Access checks](../../../packages/auxiliary/heidrun_code_dashboard_server/src/access.rs), [routes](../../../packages/auxiliary/heidrun_code_dashboard_server/src/router.rs), [application log fields](../../../packages/apps/desktop_tauri/src/heidrun_code_dashboard/local_network.rs).

### 2.3. Earlier Mire pairing

When the new settings file is missing, Heidrun Code moves the older Mire settings into its place. The old `/mire` address returns a redirect with the same query to the current page. The redirect serves no Dashboard content. The current page can accept a valid old cookie and copy it into the new cookie. [Rename request](https://github.com/heidrun-org/heidrun_code/issues/989), [migration and redirect details](../migration_reference/dashboard_data_conversion.md#2-implementation-notes).

## 3. Browser display

The page shows the shared Dashboard graph and sidebar. The browser display omits **Open in Heidrun Code**, the terminal preview, and the transcript preview. A browser that allows full screen shows a **Full screen** button. At 760 pixels of viewport width or less, the sidebar goes below the graph and the folded strip becomes one horizontal row. [Browser display implementation](../../../packages/apps/web_frontend/src/components/heidrun_code_dashboard/HeidrunCodeDashboardLocalNetworkRoot.vue).

The page asks the browser to keep the screen awake when the browser offers Screen Wake Lock. On plain HTTP or if that request is refused, the page starts a silent video after the first touch to keep the display awake where the browser permits it. Current WebKit playback constraints are recorded in the [conversion notes](../migration_reference/dashboard_data_conversion.md#23-screen-wake-implementation). [Screen wake request](https://github.com/heidrun-org/heidrun_code/issues/991), [screen wake tests](../../../packages/apps/web_frontend/src/components/heidrun_code_dashboard/heidrun_code_dashboard_screen_awake.test.ts).

The browser reads the current state every second. After a failed read, the page reports the lost connection and retries every three seconds until a read succeeds. All devices use the same source observations as the desktop displays. [Browser state tests](../../../packages/apps/web_frontend/src/stores/heidrun_code_dashboard/heidrun_code_dashboard_local_network_session.test.ts), [shared collection details](../migration_reference/dashboard_data_conversion.md#2-implementation-notes).
