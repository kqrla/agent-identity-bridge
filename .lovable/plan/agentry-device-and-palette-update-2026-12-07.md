# agentry device and palette update

## scope
- Present every agent as having its own persistent computer, supporting linux or another machine environment.
- Show a cloud-phone sidecar as an experimental extension, not a live service.
- Give the device preview a compact, dark homescreen feel inspired by the supplied reference.
- Apply Catppuccin Mocha through shared semantic color tokens.
- Add the requested lowercase project guides, describing only the app's actual current capabilities and a future migration path.

## implementation
- Update the home, device, and sample identity pages for consistent product language.
- Rework the device preview into paired desktop and phone homescreens, retaining the shared site frame and per-page metadata.
- Replace existing dark theme token values with Catppuccin Mocha colors; avoid one-off component colors.
- Add the local run, portability, architecture, feature, stack, overview, and future roadmap documents in lowercase.

## verification
- Run the existing routing tests.
- Check the home and device pages at desktop and mobile widths, plus browser errors and current build logs.
- Confirm page titles and descriptions remain unique and the changed pages render without overflow.
