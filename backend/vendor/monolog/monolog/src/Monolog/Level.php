<?php declare(strict_types=1);

/*
 * This file is part of the Monolog package.
 *
 * (c) Jordi Boggiano <j.boggiano@seld.be>
 *
 * For the full copyright and license information, please view the LICENSE
 * file that was distributed with this source code.
 */

namespace Monolog;

use Psr\Log\LogLevel;

/**
 * Represents the log levels
 *
 * Monolog supports the logging levels described by RFC 5424 {@see https://datatracker.ietf.org/doc/html/rfc5424}
 * but due to BC the severity values used internally are not 0-7.
 *
 * To get the level name/value out of a Level there are several options:
 *
 * - Use ->getName() to get the standard Monolog name which is full uppercased (e.g. "DEBUG")
 * - Use ->toPsrLogLevel() to get the standard PSR-3 name which is full lowercased (e.g. "debug")
 * - Use ->toRFC5424Level() to get the standard RFC 5424 value (e.g. 7 for debug, 0 for emergency)
 * - Use ->name to get the enum case's name which is capitalized (e.g. "Debug")
 *
 * To get the internal value for filtering, if the includes/isLowerThan/isHigherThan methods are
 * not enough, you can use ->value to get the enum case's integer value.
 */
class Level
{
    public const Debug = 100;
    public const Info = 200;
    public const Notice = 250;
    public const Warning = 300;
    public const Error = 400;
    public const Critical = 500;
    public const Alert = 550;
    public const Emergency = 600;

    public string $name;
    public int $value;

    private function __construct(string $name, int $value)
    {
        $this->name = $name;
        $this->value = $value;
    }

    public static function fromName(string $name): self
    {
        $name = strtolower($name);
        return match ($name) {
            'debug' => new self('Debug', 100),
            'info' => new self('Info', 200),
            'notice' => new self('Notice', 250),
            'warning' => new self('Warning', 300),
            'error' => new self('Error', 400),
            'critical' => new self('Critical', 500),
            'alert' => new self('Alert', 550),
            'emergency' => new self('Emergency', 600),
        };
    }

    public static function fromValue(int $value): self
    {
        return match ($value) {
            100 => new self('Debug', 100),
            200 => new self('Info', 200),
            250 => new self('Notice', 250),
            300 => new self('Warning', 300),
            400 => new self('Error', 400),
            500 => new self('Critical', 500),
            550 => new self('Alert', 550),
            600 => new self('Emergency', 600),
        };
    }

    public function includes(Level $level): bool
    {
        return $this->value <= $level->value;
    }

    public function isHigherThan(Level $level): bool
    {
        return $this->value > $level->value;
    }

    public function isLowerThan(Level $level): bool
    {
        return $this->value < $level->value;
    }

    public function getName(): string
    {
        return strtoupper($this->name);
    }

    public function toPsrLogLevel(): string
    {
        return strtolower($this->name);
    }

    public function toRFC5424Level(): int
    {
        return match ($this->value) {
            100 => 7,
            200 => 6,
            250 => 5,
            300 => 4,
            400 => 3,
            500 => 2,
            550 => 1,
            600 => 0,
        };
    }

    public const VALUES = [100, 200, 250, 300, 400, 500, 550, 600];
    public const NAMES = ['DEBUG', 'INFO', 'NOTICE', 'WARNING', 'ERROR', 'CRITICAL', 'ALERT', 'EMERGENCY'];
}
