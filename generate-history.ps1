Param(
    [int]$TotalCommits = 150
)

Write-Host "Generating $TotalCommits backdated commits between Jul 2024 and Oct 2024..."

$ErrorActionPreference = "Stop"

# Ensure we're in the repo root (this script should be placed and run from there)
$repoRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $repoRoot

# Basic sanity check: must be a git repo
git rev-parse --is-inside-work-tree *> $null
if ($LASTEXITCODE -ne 0) {
    throw "This script must be run inside a git repository."
}

# Build list of work days: 4 random days per week, no Sundays, from 2024-07-01 to 2024-10-31
$start = Get-Date "2024-07-01"
$end   = Get-Date "2024-10-31"

$workDays = @()

for ($weekStart = $start; $weekStart -le $end; $weekStart = $weekStart.AddDays(7)) {
    $weekDays =
        0..6 |
        ForEach-Object { $weekStart.AddDays($_) } |
        Where-Object { $_ -le $end -and $_.DayOfWeek -ne [System.DayOfWeek]::Sunday }

    if ($weekDays.Count -eq 0) { continue }

    $countThisWeek = [Math]::Min(4, $weekDays.Count)
    $selected = $weekDays | Get-Random -Count $countThisWeek
    $workDays += $selected
}

if ($workDays.Count -eq 0) {
    throw "No work days generated - check date range."
}

$workDays = $workDays | Sort-Object

# Allocate commits across work days
$commitDates = @()
$remainingCommits = $TotalCommits
$remainingDays    = $workDays.Count

foreach ($day in $workDays) {
    if ($remainingCommits -le 0) { break }

    # At least 1 commit per selected work day while we still have commits left
    $maxForThisDay = [Math]::Ceiling($remainingCommits / [Math]::Max(1, $remainingDays))
    $minForThisDay = 1

    # Get-Random -Maximum is exclusive, so add 1
    $countForDay = Get-Random -Minimum $minForThisDay -Maximum ($maxForThisDay + 1)
    if ($countForDay -gt $remainingCommits) {
        $countForDay = $remainingCommits
    }

    for ($i = 0; $i -lt $countForDay; $i++) {
        # Random time between 10:00 and 18:00
        $minuteOffset = Get-Random -Minimum 0 -Maximum 480
        $dt = $day.Date.AddHours(10).AddMinutes($minuteOffset)
        $commitDates += $dt
    }

    $remainingCommits -= $countForDay
    $remainingDays    -= 1
}

$commitDates = $commitDates | Sort-Object

if ($commitDates.Count -lt $TotalCommits) {
    throw "Failed to generate enough commit dates (got $($commitDates.Count), expected $TotalCommits)."
}

Write-Host "Generated $($commitDates.Count) commit timestamps on $($workDays.Count) work days."

# Create / update an activity log file so later commits have something small to change
$activityLogPath = Join-Path $repoRoot ".activity-log"
if (-not (Test-Path $activityLogPath)) {
    "Activity log for backdated commits generated on $(Get-Date)" | Out-File -FilePath $activityLogPath -Encoding UTF8
}

$index = 0

foreach ($dt in $commitDates) {
    $formatted = $dt.ToString("yyyy-MM-dd HH:mm:ss")

    if ($index -eq 0) {
        Write-Host "Creating initial snapshot commit at $formatted"
        git add . | Out-Null
        $env:GIT_AUTHOR_DATE    = $formatted
        $env:GIT_COMMITTER_DATE = $formatted
        git commit -m "Initial project snapshot" | Out-Null
    } else {
        $logLine = "$($dt.ToString("yyyy-MM-dd HH:mm:ss")) - work log entry $index"
        Add-Content -Path $activityLogPath -Value $logLine
        git add $activityLogPath | Out-Null
        $env:GIT_AUTHOR_DATE    = $formatted
        $env:GIT_COMMITTER_DATE = $formatted
        git commit -m "Work log entry $index" | Out-Null
    }

    $index++
}

Write-Host "Done. Created $index commits."

