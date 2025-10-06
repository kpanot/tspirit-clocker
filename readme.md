# Clock in - out teamSpirit

## Setup

You should install it with

```shell
git clone ....
cd ./tspirit-clocker
npm i
```

and create the 2 environment variables with your credential:

```shell
export LOGIN=<your login>
export PASSWORD=<your password>
```

## Run

Clock in with the command:

```shell
npm run clock-in
```

clock out with the command:

```shell
npm run clock-out
```

> [!TIP]
> You can schedule the recurrent run with [Task Scheduler on Windows](https://support.microsoft.com/en-gb/office/create-recurring-tasks-88a4d903-38c3-4665-870e-4810b752f2c4) and [launchctl on MacOs](https://support.apple.com/fr-fr/guide/terminal/apdc6c1077b-5d5d-4d35-9c19-60f2397b2369/mac) with 2 provided plist files **workingday.clock-in.plist** and **workingday.clock-out.plist**.
